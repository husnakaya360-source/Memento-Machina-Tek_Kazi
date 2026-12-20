import { Fragment, useEffect, useMemo, useState } from 'react';
import L from 'leaflet';
import {
  CircleMarker,
  MapContainer,
  Marker,
  Polygon,
  Polyline,
  Popup,
  TileLayer,
  Tooltip,
  useMap,
} from 'react-leaflet';
import { COLOR_PALETTE, MAP_CONFIG } from '../config';
import areaRaw from '../data/area.json';
import boreholesRaw from '../data/boreholes.json';
import parcelsRaw from '../data/parcels.json';
import streetsRaw from '../data/streets.json';
import {
  getAreaBoundsLatLng,
  getAreaCenterLatLng,
  localPolygonToLatLngs,
  localToLatLng,
  rectToLatLngPolygon,
} from '../lib/geo';
import type {
  AreaData,
  BoreholeData,
  LocalPoint,
  ParcelData,
  StreetsData,
} from '../types';

const areaData = areaRaw as AreaData;
const streetsData = streetsRaw as StreetsData;
const parcelsData = parcelsRaw as ParcelData[];
const boreholesData = boreholesRaw as BoreholeData[];

interface NeighborhoodMapProps {
  step: number;
  selectedBoreholeId: string | null;
  onSelectBorehole: (id: string) => void;
  trenchProgress: number; // 0..100 (Adım 5 animasyonu)
  trenchScanned: boolean; // Adım 6 tarama tamamlandı mı
  permitGranted: boolean; // Adım 7 ruhsat verildi mi
  activeBuildYear: number; // 0, 1, 2, 3 (Adım 7 binaların yıllara göre görünümü)
  offlineSimulated?: boolean;
}

/**
 * Polyline noktaları boyunca belirli bir yüzdeye (0..1) kadar kısmi çizgi üretir.
 * Adım 5'teki ortak hendek açım animasyonunun deterministik geometrisidir.
 */
function slicePolylineByRatio(
  points: LocalPoint[],
  ratio: number,
): [number, number][] {
  if (ratio <= 0 || points.length < 2) return [];
  if (ratio >= 1) return points.map(localToLatLng);

  const segmentLengths: number[] = [];
  let totalLength = 0;
  for (let i = 0; i < points.length - 1; i += 1) {
    const dx = points[i + 1].x - points[i].x;
    const dy = points[i + 1].y - points[i].y;
    const len = Math.hypot(dx, dy);
    segmentLengths.push(len);
    totalLength += len;
  }

  let remaining = totalLength * ratio;
  const result: LocalPoint[] = [points[0]];

  for (let i = 0; i < segmentLengths.length; i += 1) {
    const segLen = segmentLengths[i];
    if (remaining >= segLen) {
      result.push(points[i + 1]);
      remaining -= segLen;
    } else if (remaining > 0) {
      const t = remaining / segLen;
      result.push({
        x: points[i].x + (points[i + 1].x - points[i].x) * t,
        y: points[i].y + (points[i + 1].y - points[i].y) * t,
      });
      break;
    } else {
      break;
    }
  }

  return result.map(localToLatLng);
}

/**
 * Adım 1'e girildiğinde veya pencere boyutu değiştiğinde haritayı 300m x 250m alana odaklar.
 */
function MapBoundsController({ step }: { step: number }) {
  const map = useMap();

  useEffect(() => {
    const bounds = getAreaBoundsLatLng();
    map.fitBounds(bounds, { padding: [26, 26], animate: step === 1 });
  }, [map, step]);

  return null;
}

function makeTextDivIcon(
  text: string,
  className: string,
  width = 48,
  height = 20,
): L.DivIcon {
  return L.divIcon({
    className: 'bg-transparent border-0',
    iconSize: [width, height],
    iconAnchor: [width / 2, height / 2],
    html: `<div class="${className}">${text}</div>`,
  });
}

export function NeighborhoodMap({
  step,
  selectedBoreholeId,
  onSelectBorehole,
  trenchProgress,
  trenchScanned,
  permitGranted,
  activeBuildYear,
  offlineSimulated = false,
}: NeighborhoodMapProps) {
  const [tileLoadErrorCount, setTileLoadErrorCount] = useState(0);

  const center = useMemo(() => getAreaCenterLatLng(), []);
  const boundaryLatLngs = useMemo(
    () => localPolygonToLatLngs(areaData.boundary),
    [],
  );
  const creekLatLngs = useMemo(
    () => localPolygonToLatLngs(areaData.creekLine),
    [],
  );

  // Adım 5 animasyonunda 3 hendek kolunu sırayla aç (0-45% Ana Cadde, 45-72% 1. Sokak, 72-100% 2. Sokak)
  const animatedTrenchSegments = useMemo(() => {
    if (step < 5) return [];
    const effectiveProgress = step >= 6 ? 100 : trenchProgress;
    const p1 = Math.min(1, effectiveProgress / 45);
    const p2 = Math.min(1, Math.max(0, (effectiveProgress - 45) / 27));
    const p3 = Math.min(1, Math.max(0, (effectiveProgress - 72) / 28));

    return [
      slicePolylineByRatio(streetsData.trenchPath[0], p1),
      slicePolylineByRatio(streetsData.trenchPath[1], p2),
      slicePolylineByRatio(streetsData.trenchPath[2], p3),
    ].filter((line) => line.length >= 2);
  }, [step, trenchProgress]);

  const showOfflineGrid = offlineSimulated || tileLoadErrorCount >= 2;

  // 4 kurum için parsel sınırındaki bağlantı ucu ofsetleri (metre)
  const stubUtilityDots = [
    { id: 'su', label: 'Su', color: COLOR_PALETTE.water, dx: -1.8, dy: 2.2 },
    { id: 'dogalgaz', label: 'Doğalgaz', color: COLOR_PALETTE.gas, dx: 1.8, dy: 2.2 },
    { id: 'elektrik', label: 'Elektrik', color: COLOR_PALETTE.electricity, dx: -1.8, dy: -2.2 },
    { id: 'internet', label: 'İnternet', color: COLOR_PALETTE.internet, dx: 1.8, dy: -2.2 },
  ];

  return (
    <div className="relative h-[520px] w-full overflow-hidden rounded-2xl border border-slate-300 bg-[#eef2f6] shadow-sm xl:h-[600px]">
      {/* Üst sol bilgi rozetleri */}
      <div className="pointer-events-none absolute top-3 left-14 z-[500] flex flex-wrap items-center gap-2">
        <span className="rounded-lg border border-slate-300 bg-white/95 px-3 py-1 text-xs font-bold text-slate-900 shadow-sm">
          {step === 1
            ? 'Bölgenin 3B modeli (temsili) — 300 m × 250 m'
            : `Adım ${step}/7 • Örnek Gelişme Alanı (300 m × 250 m)`}
        </span>

        {showOfflineGrid && (
          <span className="rounded-lg border border-amber-300 bg-amber-50/95 px-2.5 py-1 text-xs font-semibold text-amber-900 shadow-sm">
            Çevrimdışı vektör harita modu
          </span>
        )}

        {step >= 6 && trenchScanned && (
          <span className="rounded-lg border border-sky-300 bg-[#0072B2] px-2.5 py-1 text-xs font-bold text-white shadow-sm">
            Hendek tarandı ve kaydedildi
          </span>
        )}
      </div>

      {/* Adım 7 sabit yol kazısı sayacı */}
      {step === 7 && (
        <div className="pointer-events-none absolute top-3 right-3 z-[500] rounded-xl border-2 border-[#009E73] bg-white/95 px-3.5 py-2 shadow-md">
          <div className="text-[11px] font-semibold text-slate-600">
            Bina bağlantısı için açılan yol kazısı
          </div>
          <div className="text-center text-2xl font-extrabold tabular-nums text-[#009E73]">
            0
          </div>
        </div>
      )}

      <MapContainer
        center={center}
        zoom={MAP_CONFIG.initialZoom}
        minZoom={15}
        maxZoom={19}
        scrollWheelZoom={true}
        attributionControl={false}
        className={`h-full w-full ${showOfflineGrid ? 'offline-map-grid' : ''}`}
      >
        <MapBoundsController step={step} />

        {!offlineSimulated && (
          <TileLayer
            url={MAP_CONFIG.tileUrl}
            attribution={MAP_CONFIG.attributionText}
            eventHandlers={{
              tileerror: () => {
                setTileLoadErrorCount((count) => count + 1);
              },
            }}
          />
        )}

        {/* ADIM 1+: 300m x 250m geliştirme alanı sınırı */}
        <Polygon
          positions={boundaryLatLngs}
          pathOptions={{
            color: '#0072B2',
            weight: step === 1 ? 4 : 2.5,
            dashArray: step === 1 ? '8 6' : undefined,
            fillColor: '#0072B2',
            fillOpacity: step === 1 ? 0.14 : 0.03,
          }}
        />

        {/* ADIM 2+: Zemin etüdü bölgeleri (Uygun / Önlemli / Uygun değil) */}
        {step >= 2 &&
          areaData.zones.map((zone) => (
            <Polygon
              key={zone.id}
              positions={localPolygonToLatLngs(zone.polygon)}
              pathOptions={{
                color: zone.color,
                weight: 1.5,
                fillColor: zone.color,
                fillOpacity: step === 2 ? 0.28 : 0.14,
              }}
            >
              <Tooltip sticky direction="top">
                <span className="font-bold">{zone.label}</span>
              </Tooltip>
            </Polygon>
          ))}

        {/* ADIM 2+: Dere yatağı hattı */}
        {step >= 2 && (
          <Polyline
            positions={creekLatLngs}
            pathOptions={{
              color: '#0284c7',
              weight: 4,
              dashArray: '6 6',
              opacity: 0.85,
            }}
          >
            <Tooltip sticky>Dere yatağı (yapılaşmaya kapalı şerit)</Tooltip>
          </Polyline>
        )}

        {/* ADIM 2+: Sokaklar */}
        {step >= 2 &&
          streetsData.streets.map((street) => (
            <Polyline
              key={street.id}
              positions={localPolygonToLatLngs(street.points)}
              pathOptions={{
                color: '#475569',
                weight: street.id === 'ana-cadde' ? 14 : 11,
                opacity: step >= 4 ? 0.85 : 0.45,
                lineCap: 'round',
              }}
            >
              <Tooltip sticky>{street.name}</Tooltip>
            </Polyline>
          ))}

        {/* ADIM 2+: Parseller */}
        {step >= 2 &&
          parcelsData.map((parcel) => {
            const isClosed = !parcel.buildable;
            const isBuilt =
              step === 7 &&
              permitGranted &&
              parcel.buildable &&
              parcel.buildYear !== null &&
              parcel.buildYear <= activeBuildYear;

            const fillColor = isClosed
              ? COLOR_PALETTE.soilUnsuitable
              : isBuilt
                ? '#0072B2'
                : parcel.zone === 'uygun'
                  ? COLOR_PALETTE.soilSuitable
                  : COLOR_PALETTE.soilPrecaution;

            const centerPoint = localToLatLng({
              x: (parcel.x1 + parcel.x2) / 2,
              y: (parcel.y1 + parcel.y2) / 2,
            });

            return (
              <Fragment key={parcel.id}>
                <Polygon
                  positions={rectToLatLngPolygon(
                    parcel.x1,
                    parcel.y1,
                    parcel.x2,
                    parcel.y2,
                  )}
                  pathOptions={{
                    color: isClosed
                      ? '#9a3412'
                      : isBuilt
                        ? '#0f172a'
                        : '#334155',
                    weight: isBuilt ? 2.5 : 1.5,
                    dashArray: isClosed ? '5 4' : undefined,
                    fillColor,
                    fillOpacity: isClosed ? 0.35 : isBuilt ? 0.78 : 0.25,
                  }}
                >
                  <Tooltip sticky>
                    <div className="text-xs">
                      <div className="font-bold">Parsel {parcel.label}</div>
                      {isClosed ? (
                        <div className="text-red-700 font-semibold">
                          Dere yatağı — Yapılaşmaya kapalı
                        </div>
                      ) : isBuilt ? (
                        <div className="text-emerald-700 font-semibold">
                          Yıl {parcel.buildYear} binası — Parsel ucundan bağlı
                        </div>
                      ) : (
                        <div>
                          Bölge:{' '}
                          {parcel.zone === 'uygun' ? 'Uygun' : 'Önlemli'}
                        </div>
                      )}
                    </div>
                  </Tooltip>
                </Polygon>

                {/* Parsel etiketi (divIcon, resim dosyası kullanılmaz) */}
                <Marker
                  position={centerPoint}
                  interactive={false}
                  icon={makeTextDivIcon(
                    isClosed
                      ? `${parcel.label} ✕`
                      : isBuilt
                        ? `${parcel.label} • Y${parcel.buildYear}`
                        : parcel.label,
                    isClosed
                      ? 'rounded bg-red-900/85 px-1.5 py-0.5 text-[10px] font-bold text-white text-center shadow-sm'
                      : isBuilt
                        ? 'rounded bg-slate-900/90 px-1.5 py-0.5 text-[10px] font-bold text-white text-center shadow-sm'
                        : 'rounded bg-white/85 px-1 py-0.5 text-[9.5px] font-bold text-slate-800 text-center border border-slate-300',
                    isBuilt ? 48 : 34,
                    16,
                  )}
                />
              </Fragment>
            );
          })}

        {/* ADIM 4+: Ortak hendek plan çizgisi */}
        {step >= 4 &&
          streetsData.trenchPath.map((path, index) => (
            <Polyline
              key={`planned-trench-${index}`}
              positions={localPolygonToLatLngs(path)}
              pathOptions={{
                color: trenchScanned
                  ? COLOR_PALETTE.trenchRecorded
                  : step === 4
                    ? '#0f172a'
                    : '#64748b',
                weight: trenchScanned ? 6 : 4,
                dashArray: step === 4 ? '8 6' : undefined,
                opacity: step === 4 ? 0.95 : trenchScanned ? 0.95 : 0.45,
              }}
            />
          ))}

        {/* ADIM 5+: İlerleyen animasyonlu ortak kazı hendeği */}
        {step >= 5 &&
          animatedTrenchSegments.map((line, index) => (
            <Polyline
              key={`active-trench-${index}`}
              positions={line}
              pathOptions={{
                color: trenchScanned
                  ? COLOR_PALETTE.trenchRecorded
                  : COLOR_PALETTE.trenchExcavating,
                weight: 6.5,
                opacity: 0.98,
                lineCap: 'round',
              }}
            />
          ))}

        {/* ADIM 4+: Her yapılaşılabilir parselin sınırındaki 4'lü bağlantı ucu */}
        {step >= 4 &&
          parcelsData
            .filter((p) => p.buildable)
            .map((parcel) => {
              const isConnected =
                step === 7 &&
                permitGranted &&
                parcel.buildYear !== null &&
                parcel.buildYear <= activeBuildYear;

              return (
                <Fragment key={`stub-${parcel.id}`}>
                  {/* Hendekten parsel sınırına önceden bırakılan yan bağlantı */}
                  <Polyline
                    positions={[
                      localToLatLng(parcel.trenchTapPoint),
                      localToLatLng(parcel.stubPoint),
                    ]}
                    pathOptions={{
                      color: isConnected ? COLOR_PALETTE.soilSuitable : '#334155',
                      weight: isConnected ? 3.5 : 2,
                      dashArray: isConnected ? undefined : '3 3',
                    }}
                  />

                  {/* Su, Doğalgaz, Elektrik ve İnternet bağlantı ucu noktaları */}
                  {stubUtilityDots.map((dot) => (
                    <CircleMarker
                      key={`${parcel.id}-${dot.id}`}
                      center={localToLatLng({
                        x: parcel.stubPoint.x + dot.dx,
                        y: parcel.stubPoint.y + dot.dy,
                      })}
                      radius={isConnected ? 4.2 : 3.2}
                      pathOptions={{
                        color: '#ffffff',
                        weight: 1,
                        fillColor: dot.color,
                        fillOpacity: 1,
                      }}
                    >
                      <Tooltip>
                        {parcel.label} — {dot.label} bağlantı ucu
                      </Tooltip>
                    </CircleMarker>
                  ))}
                </Fragment>
              );
            })}

        {/* ADIM 2: Sondaj noktaları (CircleMarker + tıklanınca örnek rapor) */}
        {step === 2 &&
          boreholesData.map((bh) => {
            const isSelected = selectedBoreholeId === bh.id;
            const fillColor =
              bh.zone === 'uygun'
                ? COLOR_PALETTE.soilSuitable
                : bh.zone === 'onlemli'
                  ? COLOR_PALETTE.soilPrecaution
                  : COLOR_PALETTE.soilUnsuitable;

            return (
              <CircleMarker
                key={bh.id}
                center={localToLatLng(bh.point)}
                radius={isSelected ? 11 : 8}
                pathOptions={{
                  color: isSelected ? '#0f172a' : '#ffffff',
                  weight: isSelected ? 3 : 2,
                  fillColor,
                  fillOpacity: 0.95,
                }}
                eventHandlers={{
                  click: () => onSelectBorehole(bh.id),
                }}
              >
                <Tooltip direction="top" offset={[0, -8]} permanent>
                  <span className="text-[11px] font-bold">{bh.code}</span>
                </Tooltip>
                <Popup>
                  <div className="min-w-[200px] text-xs">
                    <div className="font-bold text-slate-900">
                      Sondaj {bh.code}
                    </div>
                    <div className="mt-1 text-slate-700">
                      <strong>Zemin sınıfı:</strong> {bh.soilClass}
                    </div>
                    <div className="text-slate-700">
                      <strong>Yeraltı suyu:</strong> {bh.groundwaterDepthM} m
                    </div>
                    <div className="mt-1 text-slate-600">{bh.note}</div>
                  </div>
                </Popup>
              </CircleMarker>
            );
          })}
      </MapContainer>

      {/* Zorunlu OpenStreetMap atfı — çevrimiçi veya çevrimdışı her zaman görünür */}
      <div className="pointer-events-auto absolute right-0 bottom-0 z-[500] rounded-tl-lg border-t border-l border-slate-300 bg-white/95 px-2.5 py-1 text-[11px] font-medium text-slate-700 shadow-sm">
        {MAP_CONFIG.attributionText}
      </div>
    </div>
  );
}
