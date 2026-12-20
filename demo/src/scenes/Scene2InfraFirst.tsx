import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  Lock,
  Play,
  Radar,
  Unlock,
} from 'lucide-react';
import { NeighborhoodMap } from '../components/NeighborhoodMap';
import { SampleBadge } from '../components/SampleBadge';
import { Terrain3DPreviewSvg } from '../components/Terrain3DPreviewSvg';
import { TrenchCrossSectionSvg } from '../components/TrenchCrossSectionSvg';
import {
  COLOR_PALETTE,
  DEFAULT_COMPARISON_CONFIG,
  PROJECT_CONFIG,
  SCENE2_STEPS,
} from '../config';
import areaRaw from '../data/area.json';
import boreholesRaw from '../data/boreholes.json';
import parcelsRaw from '../data/parcels.json';
import utilitiesRaw from '../data/utilities.json';
import { formatCurrencyTL, formatNumberTR } from '../lib/format';
import { calculateHousingCap } from '../lib/housingCap';
import type {
  AreaData,
  BoreholeData,
  ComparisonResult,
  HousingCapInputs,
  ParcelData,
  UtilityId,
  UtilityProviderData,
  UtilityStatus,
} from '../types';

const areaData = areaRaw as AreaData;
const boreholesData = boreholesRaw as BoreholeData[];
const parcelsData = parcelsRaw as ParcelData[];
const utilitiesData = utilitiesRaw as UtilityProviderData[];

const STATUS_ORDER: UtilityStatus[] = ['bekliyor', 'dosendi', 'test_edildi'];
const STATUS_LABELS: Record<UtilityStatus, string> = {
  bekliyor: 'Bekliyor',
  dosendi: 'Döşendi',
  test_edildi: 'Test edildi',
};

interface Scene2InfraFirstProps {
  step: number;
  onSelectStep: (step: number) => void;
  housingInputs: HousingCapInputs;
  onChangeHousingInputs: (next: HousingCapInputs) => void;
  utilityStatuses: Record<UtilityId, UtilityStatus>;
  onChangeUtilityStatus: (id: UtilityId, status: UtilityStatus) => void;
  onMarkAllUtilitiesTested: () => void;
  trenchScanned: boolean;
  onScanTrench: () => void;
  permitGranted: boolean;
  onGrantPermit: () => void;
  comparisonResult: ComparisonResult;
}

export function Scene2InfraFirst({
  step,
  onSelectStep,
  housingInputs,
  onChangeHousingInputs,
  utilityStatuses,
  onChangeUtilityStatus,
  onMarkAllUtilitiesTested,
  trenchScanned,
  onScanTrench,
  permitGranted,
  onGrantPermit,
  comparisonResult,
}: Scene2InfraFirstProps) {
  const [selectedBoreholeId, setSelectedBoreholeId] = useState<string>('S7');
  const [trenchProgress, setTrenchProgress] = useState<number>(0);
  const [excavationRunId, setExcavationRunId] = useState<number>(0);
  const [activeBuildYear, setActiveBuildYear] = useState<number>(0);
  const [showLockedTooltip, setShowLockedTooltip] = useState<boolean>(false);

  const buildableParcels = useMemo(
    () => parcelsData.filter((p) => p.buildable),
    [],
  );
  const closedParcels = useMemo(
    () => parcelsData.filter((p) => !p.buildable),
    [],
  );

  const selectedBorehole = useMemo(
    () =>
      boreholesData.find((b) => b.id === selectedBoreholeId) ??
      boreholesData[0],
    [selectedBoreholeId],
  );

  const housingCapResult = useMemo(
    () => calculateHousingCap(housingInputs),
    [housingInputs],
  );

  const testedCount = useMemo(
    () =>
      utilitiesData.filter((u) => utilityStatuses[u.id] === 'test_edildi')
        .length,
    [utilityStatuses],
  );
  const allUtilitiesTested = testedCount === utilitiesData.length;
  const infraReady = allUtilitiesTested && trenchScanned;

  // Adım 5'e girildiğinde deterministik hendek açma ve gün sayacı animasyonu (0 -> 100%, Gün 0 -> 22)
  useEffect(() => {
    if (step !== 5) {
      if (step > 5) setTrenchProgress(100);
      return;
    }

    setTrenchProgress(0);
    let current = 0;
    const timer = window.setInterval(() => {
      current = Math.min(100, current + 4);
      setTrenchProgress(current);
      if (current >= 100) {
        window.clearInterval(timer);
      }
    }, 90);

    return () => window.clearInterval(timer);
  }, [step, excavationRunId]);

  // Adım 7'de ruhsat verilince binalar Yıl 1 -> Yıl 2 -> Yıl 3 sırasıyla belirir
  useEffect(() => {
    if (!permitGranted) {
      setActiveBuildYear(0);
      return;
    }

    setActiveBuildYear(1);
    const t2 = window.setTimeout(() => setActiveBuildYear(2), 950);
    const t3 = window.setTimeout(() => setActiveBuildYear(3), 1900);

    return () => {
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [permitGranted]);

  const currentExcavationDay = Math.round((trenchProgress / 100) * 22);
  const maxBarValue = Math.max(
    1,
    ...housingCapResult.constraints.map((c) => c.maxUnits),
  );

  const cycleUtilityStatus = (id: UtilityId) => {
    const currentIndex = STATUS_ORDER.indexOf(utilityStatuses[id]);
    const nextStatus = STATUS_ORDER[(currentIndex + 1) % STATUS_ORDER.length];
    onChangeUtilityStatus(id, nextStatus);
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Üst 7 adımlı ilerleme çubuğu */}
      <section
        aria-label="Sahne 2 ilerleme çubuğu"
        className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm"
      >
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
          {SCENE2_STEPS.map((item) => {
            const isCurrent = step === item.number;
            const isDone = step > item.number;
            return (
              <button
                key={item.number}
                type="button"
                onClick={() => onSelectStep(item.number)}
                className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-left text-sm font-semibold transition-all ${
                  isCurrent
                    ? 'border-[#0072B2] bg-[#0072B2] text-white shadow-sm'
                    : isDone
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                    isCurrent
                      ? 'bg-white text-[#0072B2]'
                      : isDone
                        ? 'bg-[#009E73] text-white'
                        : 'bg-slate-200 text-slate-700'
                  }`}
                >
                  {item.number}
                </span>
                <span className="truncate">{item.shortTitle}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Ana 2 sütunlu alan: Solda harita, sağda adım paneli */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* SOL SÜTUN: Harita ve renk körlüğü dostu lejant */}
        <div className="flex flex-col gap-3 lg:col-span-7">
          <NeighborhoodMap
            step={step}
            selectedBoreholeId={selectedBoreholeId}
            onSelectBorehole={setSelectedBoreholeId}
            trenchProgress={trenchProgress}
            trenchScanned={trenchScanned}
            permitGranted={permitGranted}
            activeBuildYear={activeBuildYear}
          />

          {/* Metin etiketli renk körlüğü dostu harita açıklaması */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs shadow-sm">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
              <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700">
                <span
                  className="h-3 w-3 rounded-sm border border-slate-400"
                  style={{ backgroundColor: COLOR_PALETTE.soilSuitable }}
                />
                Uygun zemin
              </span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700">
                <span
                  className="h-3 w-3 rounded-sm border border-slate-400"
                  style={{ backgroundColor: COLOR_PALETTE.soilPrecaution }}
                />
                Önlemli zemin
              </span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700">
                <span
                  className="h-3 w-3 rounded-sm border border-slate-400"
                  style={{ backgroundColor: COLOR_PALETTE.soilUnsuitable }}
                />
                Uygun değil (Dere yatağı — kapalı)
              </span>
              {step >= 4 && (
                <>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: COLOR_PALETTE.water }}
                    />
                    Su
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: COLOR_PALETTE.gas }}
                    />
                    Doğalgaz
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: COLOR_PALETTE.electricity }}
                    />
                    Elektrik
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: COLOR_PALETTE.internet }}
                    />
                    İnternet
                  </span>
                </>
              )}
            </div>
            <SampleBadge />
          </div>
        </div>

        {/* SAĞ SÜTUN: Aktif adım kontrol ve anlatım paneli */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5">
          <div className="flex flex-col gap-4">
            <div className="flex items-start justify-between gap-2 border-b border-slate-200 pb-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#0072B2]">
                  Sahne 2 • Adım {step} / 7
                </p>
                <h2 className="text-xl font-bold text-slate-900">
                  {SCENE2_STEPS[step - 1].title}
                </h2>
              </div>
              <SampleBadge />
            </div>

            {/* ADIM 1: 3B HARİTA */}
            {step === 1 && (
              <div className="flex flex-col gap-4">
                <p className="text-sm text-slate-700">
                  Yeni yerleşim alanı daha kazma vurulmadan önce{' '}
                  <strong>{PROJECT_CONFIG.coordinationCenterName}</strong>{' '}
                  tarafından bütüncül olarak haritalanır. Alan sınırı ve eğim
                  yönü belirlenir.
                </p>

                <Terrain3DPreviewSvg />

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                    <div className="text-xs font-semibold text-slate-500">
                      Demo Konumu
                    </div>
                    <div className="mt-0.5 text-sm font-bold text-slate-900">
                      {PROJECT_CONFIG.locationLabel}
                    </div>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                    <div className="text-xs font-semibold text-slate-500">
                      Seçilen Alan
                    </div>
                    <div className="mt-0.5 text-sm font-bold tabular-nums text-slate-900">
                      300 m × 250 m (7,5 ha)
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ADIM 2: ZEMİN ETÜDÜ */}
            {step === 2 && (
              <div className="flex flex-col gap-3.5">
                <p className="text-sm text-slate-700">
                  Haritada <strong>{boreholesData.length} sondaj noktası</strong>{' '}
                  incelenir. Zemin üç bölgeye ayrılır; kırmızı dere yatağındaki{' '}
                  <strong>{closedParcels.length} parsel</strong> sonraki tüm
                  adımlarda yapılaşmaya kapalı tutulur.
                </p>

                {/* 3 bölge özeti */}
                <div className="grid grid-cols-3 gap-2 text-xs">
                  {areaData.zones.map((zone) => {
                    const count = parcelsData.filter(
                      (p) => p.zone === zone.id,
                    ).length;
                    return (
                      <div
                        key={zone.id}
                        className="rounded-xl border border-slate-200 bg-slate-50 p-2.5"
                      >
                        <div className="flex items-center gap-1.5 font-bold text-slate-900">
                          <span
                            className="h-3 w-3 shrink-0 rounded-sm"
                            style={{ backgroundColor: zone.color }}
                          />
                          <span className="truncate">{zone.shortLabel}</span>
                        </div>
                        <div className="mt-1 font-semibold text-slate-600">
                          {count} parsel{' '}
                          {zone.id === 'uygun_degil' ? '(kapalı)' : ''}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Sondaj seçici düğmeler */}
                <div>
                  <div className="mb-1.5 text-xs font-bold text-slate-600">
                    Sondaj raporu görmek için haritadan veya listeden seçin:
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {boreholesData.map((bh) => {
                      const active = bh.id === selectedBorehole.id;
                      return (
                        <button
                          key={bh.id}
                          type="button"
                          onClick={() => setSelectedBoreholeId(bh.id)}
                          className={`rounded-lg border px-2.5 py-1 text-xs font-bold transition-colors ${
                            active
                              ? 'border-[#0072B2] bg-[#0072B2] text-white'
                              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          {bh.code}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Seçilen sondaj örnek raporu */}
                <div className="rounded-xl border border-slate-300 bg-slate-50 p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-slate-900">
                      Sondaj Raporu: {selectedBorehole.code}
                    </span>
                    <span
                      className="rounded-full px-2.5 py-0.5 text-xs font-bold text-white"
                      style={{
                        backgroundColor:
                          selectedBorehole.zone === 'uygun'
                            ? COLOR_PALETTE.soilSuitable
                            : selectedBorehole.zone === 'onlemli'
                              ? COLOR_PALETTE.soilPrecaution
                              : COLOR_PALETTE.soilUnsuitable,
                      }}
                    >
                      {selectedBorehole.zone === 'uygun'
                        ? 'Uygun'
                        : selectedBorehole.zone === 'onlemli'
                          ? 'Önlemli'
                          : 'Yapılaşmaya uygun değil'}
                    </span>
                  </div>
                  <dl className="mt-2.5 space-y-1.5 text-sm">
                    <div className="flex justify-between gap-2">
                      <dt className="text-slate-500">Zemin sınıfı:</dt>
                      <dd className="font-semibold text-slate-900">
                        {selectedBorehole.soilClass}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-slate-500">Yeraltı suyu derinliği:</dt>
                      <dd className="font-semibold tabular-nums text-slate-900">
                        {selectedBorehole.groundwaterDepthM.toLocaleString('tr-TR')} m
                      </dd>
                    </div>
                    <div className="border-t border-slate-200 pt-1.5 text-xs text-slate-700">
                      <strong>Not:</strong> {selectedBorehole.note}
                    </div>
                  </dl>
                </div>
              </div>
            )}

            {/* ADIM 3: KONUT TAVANI */}
            {step === 3 && (
              <div className="flex flex-col gap-3.5">
                <div className="flex items-center justify-between rounded-xl border-2 border-[#0072B2] bg-sky-50 px-4 py-3">
                  <div>
                    <div className="text-xs font-bold uppercase text-[#0072B2]">
                      Hesaplanan Konut Tavanı (En Küçük Kısıt)
                    </div>
                    <div className="text-xs text-slate-600">
                      Altyapının güvenle taşıyabileceği üst sınır
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-3xl font-extrabold tabular-nums text-[#0072B2]">
                      {housingCapResult.capUnits}
                    </span>
                    <span className="ml-1 text-sm font-bold text-slate-700">
                      konut
                    </span>
                  </div>
                </div>

                {/* Yatay çubuk grafik + Darboğaz vurgusu */}
                <div className="space-y-2.5">
                  {housingCapResult.constraints.map((c) => {
                    const widthPct = Math.max(
                      8,
                      Math.round((c.maxUnits / maxBarValue) * 100),
                    );
                    return (
                      <div
                        key={c.id}
                        className={`rounded-xl border p-2.5 transition-colors ${
                          c.isBottleneck
                            ? 'border-[#D55E00] bg-orange-50/80'
                            : 'border-slate-200 bg-slate-50'
                        }`}
                      >
                        <div className="mb-1 flex items-center justify-between gap-2 text-xs">
                          <div className="flex items-center gap-2 font-bold text-slate-900">
                            <span>{c.label}</span>
                            {c.isBottleneck && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-[#D55E00] px-2 py-0.5 text-[11px] font-bold text-white">
                                <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                                Darboğaz
                              </span>
                            )}
                          </div>
                          <span className="font-extrabold tabular-nums text-slate-900">
                            {c.maxUnits} konut
                          </span>
                        </div>
                        <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200">
                          <div
                            className="h-full rounded-full transition-all duration-200"
                            style={{
                              width: `${widthPct}%`,
                              backgroundColor: c.isBottleneck
                                ? '#D55E00'
                                : c.color,
                            }}
                          />
                        </div>
                        <div className="mt-1 text-[11px] text-slate-500">
                          {c.formulaSummary}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Anlık güncellenen kaydırıcılar */}
                <div className="grid grid-cols-1 gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs sm:grid-cols-2">
                  <label className="flex flex-col gap-1">
                    <span className="flex justify-between font-semibold text-slate-700">
                      <span>İzin verilen kat</span>
                      <strong className="tabular-nums">
                        {housingInputs.allowedFloors} kat
                      </strong>
                    </span>
                    <input
                      type="range"
                      min={1}
                      max={8}
                      step={1}
                      value={housingInputs.allowedFloors}
                      onChange={(e) =>
                        onChangeHousingInputs({
                          ...housingInputs,
                          allowedFloors: Number(e.target.value),
                        })
                      }
                      className="accent-[#0072B2]"
                    />
                  </label>

                  <label className="flex flex-col gap-1">
                    <span className="flex justify-between font-semibold text-slate-700">
                      <span>Günlük su kapasitesi</span>
                      <strong className="tabular-nums">
                        {formatNumberTR(housingInputs.dailyWaterCapacityL)} L
                      </strong>
                    </span>
                    <input
                      type="range"
                      min={35000}
                      max={140000}
                      step={5000}
                      value={housingInputs.dailyWaterCapacityL}
                      onChange={(e) =>
                        onChangeHousingInputs({
                          ...housingInputs,
                          dailyWaterCapacityL: Number(e.target.value),
                        })
                      }
                      className="accent-[#0072B2]"
                    />
                  </label>

                  <label className="flex flex-col gap-1">
                    <span className="flex justify-between font-semibold text-slate-700">
                      <span>Atık su kanalı</span>
                      <strong className="tabular-nums">
                        {formatNumberTR(housingInputs.sewerCapacityL)} L
                      </strong>
                    </span>
                    <input
                      type="range"
                      min={35000}
                      max={140000}
                      step={5000}
                      value={housingInputs.sewerCapacityL}
                      onChange={(e) =>
                        onChangeHousingInputs({
                          ...housingInputs,
                          sewerCapacityL: Number(e.target.value),
                        })
                      }
                      className="accent-[#0072B2]"
                    />
                  </label>

                  <label className="flex flex-col gap-1">
                    <span className="flex justify-between font-semibold text-slate-700">
                      <span>Trafo gücü</span>
                      <strong className="tabular-nums">
                        {housingInputs.transformerPowerKva} kVA
                      </strong>
                    </span>
                    <input
                      type="range"
                      min={250}
                      max={1000}
                      step={25}
                      value={housingInputs.transformerPowerKva}
                      onChange={(e) =>
                        onChangeHousingInputs({
                          ...housingInputs,
                          transformerPowerKva: Number(e.target.value),
                        })
                      }
                      className="accent-[#0072B2]"
                    />
                  </label>

                  <label className="flex flex-col gap-1 sm:col-span-2">
                    <span className="flex justify-between font-semibold text-slate-700">
                      <span>Doğalgaz hat kapasitesi</span>
                      <strong className="tabular-nums">
                        {housingInputs.gasLineCapacityM3h} m³/saat
                      </strong>
                    </span>
                    <input
                      type="range"
                      min={150}
                      max={600}
                      step={15}
                      value={housingInputs.gasLineCapacityM3h}
                      onChange={(e) =>
                        onChangeHousingInputs({
                          ...housingInputs,
                          gasLineCapacityM3h: Number(e.target.value),
                        })
                      }
                      className="accent-[#0072B2]"
                    />
                  </label>
                </div>
              </div>
            )}

            {/* ADIM 4: ORTAK TASARIM */}
            {step === 4 && (
              <div className="flex flex-col gap-3.5">
                <p className="text-sm text-slate-700">
                  Dört kurum ayrı projeler çizmek yerine sokaklar boyunca{' '}
                  <strong>tek bir ortak hendek</strong> tasarlar. Yapılaşmaya
                  açık <strong>{buildableParcels.length} parselin</strong>{' '}
                  sınırına su, doğalgaz, elektrik ve fiber bağlantı uçları
                  önceden bırakılır.
                </p>

                <TrenchCrossSectionSvg />

                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-medium text-emerald-900">
                  <strong>Kırmızı bölge korunuyor:</strong> Dere yatağındaki{' '}
                  {closedParcels.map((p) => p.label).join(', ')} parsellerine
                  hat çekilmez; yeşil koridor olarak bırakılır.
                </div>
              </div>
            )}

            {/* ADIM 5: TEK KAZI */}
            {step === 5 && (
              <div className="flex flex-col gap-3.5">
                {/* Gün sayacı ve hendek açım ilerlemesi */}
                <div className="rounded-xl border border-amber-300 bg-amber-50 p-3">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="text-xs font-bold text-amber-900">
                        Ortak Hendek Açımı — Gün Sayacı
                      </div>
                      <div className="text-lg font-extrabold tabular-nums text-amber-950">
                        Gün {currentExcavationDay} / 22 ({trenchProgress}%)
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setExcavationRunId((id) => id + 1)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400 bg-white px-3 py-1.5 text-xs font-bold text-amber-900 hover:bg-amber-100"
                    >
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      Tekrar oynat
                    </button>
                  </div>
                  <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-amber-200">
                    <div
                      className="h-full rounded-full bg-amber-600 transition-all duration-100"
                      style={{ width: `${trenchProgress}%` }}
                    />
                  </div>
                </div>

                {/* 4 kurum kartı */}
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700">
                    Kurumlar sırayla döşer ve test eder ({testedCount}/4 test
                    edildi):
                  </span>
                  {!allUtilitiesTested && (
                    <button
                      type="button"
                      onClick={onMarkAllUtilitiesTested}
                      className="text-xs font-bold text-[#0072B2] underline hover:text-[#005585]"
                    >
                      Tümünü test edildi yap
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-2.5">
                  {utilitiesData.map((util) => {
                    const status = utilityStatuses[util.id];
                    return (
                      <div
                        key={util.id}
                        className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span
                              className="h-3.5 w-3.5 shrink-0 rounded-full"
                              style={{ backgroundColor: util.color }}
                            />
                            <span className="truncate text-sm font-bold text-slate-900">
                              {util.name}
                            </span>
                          </div>
                          <div className="mt-0.5 text-xs text-slate-600">
                            Döşeme: <strong>{util.dayRange}</strong> •{' '}
                            {util.pipeLabel}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => cycleUtilityStatus(util.id)}
                          className={`shrink-0 rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors ${
                            status === 'test_edildi'
                              ? 'border-emerald-600 bg-[#009E73] text-white'
                              : status === 'dosendi'
                                ? 'border-amber-500 bg-amber-100 text-amber-950'
                                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          {STATUS_LABELS[status]} →
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ADIM 6: TARAMA VE TESLİM */}
            {step === 6 && (
              <div className="flex flex-col gap-4">
                <p className="text-sm text-slate-700">
                  Hendek kapatılmadan önce her hattın konumu ve derinliği
                  taranarak dijital envantere işlenir. Böylece gelecekte kimse
                  körlemesine kazı yapmaz.
                </p>

                <button
                  type="button"
                  onClick={onScanTrench}
                  disabled={trenchScanned}
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold shadow-sm transition-colors ${
                    trenchScanned
                      ? 'cursor-default border border-sky-300 bg-sky-50 text-[#0072B2]'
                      : 'bg-[#0072B2] text-white hover:bg-[#005a8d]'
                  }`}
                >
                  <Radar className="h-5 w-5" aria-hidden="true" />
                  {trenchScanned
                    ? 'Hendek tarandı ve dijital envantere kaydedildi'
                    : 'Hendeği tara ve kaydet'}
                </button>

                {trenchScanned ? (
                  <div className="rounded-xl border-2 border-[#0072B2] bg-sky-50/70 p-4">
                    <div className="flex items-center justify-between border-b border-sky-200 pb-2">
                      <div className="flex items-center gap-2 font-bold text-[#0072B2]">
                        <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
                        <span>Teslim Tutanağı</span>
                      </div>
                      <span className="text-xs font-semibold text-slate-600">
                        Tarih: {PROJECT_CONFIG.demoDateLabel}
                      </span>
                    </div>
                    <dl className="mt-3 space-y-1.5 text-xs text-slate-800">
                      <div className="flex justify-between">
                        <dt className="text-slate-600">Bölge:</dt>
                        <dd className="font-bold">
                          {PROJECT_CONFIG.locationLabel} —{' '}
                          {PROJECT_CONFIG.neighborhoodName}
                        </dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-slate-600">Kayıtlı ortak hendek:</dt>
                        <dd className="font-bold tabular-nums">
                          608 m (3B koordinatlı tarama)
                        </dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-slate-600">Parsel bağlantı ucu:</dt>
                        <dd className="font-bold tabular-nums">
                          {buildableParcels.length} parsel × 4 hat + 2 boş boru
                        </dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-slate-600">Kurum test durumu:</dt>
                        <dd
                          className={`font-bold ${
                            allUtilitiesTested
                              ? 'text-[#009E73]'
                              : 'text-amber-700'
                          }`}
                        >
                          {testedCount} / 4 kurum test edildi
                        </dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-slate-600">Onaylayan:</dt>
                        <dd className="font-bold">
                          {PROJECT_CONFIG.coordinationCenterName}
                        </dd>
                      </div>
                    </dl>
                  </div>
                ) : (
                  <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-center text-xs text-slate-600">
                    Tarama tamamlandığında hendek haritada <strong>kayıtlı</strong>{' '}
                    mavi rengine döner ve <strong>Teslim Tutanağı</strong>{' '}
                    oluşur.
                  </div>
                )}
              </div>
            )}

            {/* ADIM 7: RUHSAT VE BAĞLANTI */}
            {step === 7 && (
              <div className="flex flex-col gap-3.5">
                {/* Ön koşul kontrol listesi */}
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
                  <div className="mb-2 font-bold text-slate-800">
                    Altyapı Hazır Belgesi Koşulları:
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5 font-medium text-slate-700">
                        <CheckCircle2
                          className={`h-4 w-4 ${
                            allUtilitiesTested
                              ? 'text-[#009E73]'
                              : 'text-slate-300'
                          }`}
                          aria-hidden="true"
                        />
                        Dört kurumun hattı &quot;Test edildi&quot; ({testedCount}/4)
                      </span>
                      {!allUtilitiesTested && (
                        <button
                          type="button"
                          onClick={() => onSelectStep(5)}
                          className="font-bold text-[#0072B2] underline"
                        >
                          Adım 5&apos;e git
                        </button>
                      )}
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5 font-medium text-slate-700">
                        <CheckCircle2
                          className={`h-4 w-4 ${
                            trenchScanned ? 'text-[#009E73]' : 'text-slate-300'
                          }`}
                          aria-hidden="true"
                        />
                        Hendek taraması ve teslim tutanağı tamamlandı
                      </span>
                      {!trenchScanned && (
                        <button
                          type="button"
                          onClick={() => onSelectStep(6)}
                          className="font-bold text-[#0072B2] underline"
                        >
                          Adım 6&apos;ya git
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Altyapı Hazır Belgesi kartı (koşullar sağlanınca açılır) */}
                {infraReady && (
                  <div className="rounded-xl border-2 border-[#009E73] bg-emerald-50/70 p-3.5">
                    <div className="flex items-center justify-between border-b border-emerald-200 pb-2">
                      <div className="flex items-center gap-2 text-sm font-extrabold text-emerald-900">
                        <FileCheck2 className="h-5 w-5 text-[#009E73]" aria-hidden="true" />
                        Altyapı Hazır Belgesi
                      </div>
                      <span className="text-xs font-bold text-emerald-800">
                        {PROJECT_CONFIG.demoDateLabel}
                      </span>
                    </div>
                    <div className="mt-2 space-y-1 text-xs text-slate-800">
                      <div>
                        <strong>Proje / Bölge:</strong> {PROJECT_CONFIG.projectName}{' '}
                        — {PROJECT_CONFIG.locationLabel} ({PROJECT_CONFIG.neighborhoodName})
                      </div>
                      <div>
                        <strong>Döşenen hatlar:</strong> Su, Doğalgaz, Elektrik,
                        İnternet + 2 boş yedek boru
                      </div>
                    </div>
                    <div className="mt-2.5 grid grid-cols-3 gap-2 border-t border-emerald-200 pt-2 text-[11px] text-slate-600">
                      <div className="rounded bg-white px-2 py-1 text-center border border-emerald-200">
                        <div className="font-bold text-slate-800">Koordinasyon</div>
                        <div className="text-[#009E73] font-semibold">Onaylı ✓</div>
                      </div>
                      <div className="rounded bg-white px-2 py-1 text-center border border-emerald-200">
                        <div className="font-bold text-slate-800">4 Altyapı Kurumu</div>
                        <div className="text-[#009E73] font-semibold">İmzalı ✓</div>
                      </div>
                      <div className="rounded bg-white px-2 py-1 text-center border border-emerald-200">
                        <div className="font-bold text-slate-800">Tarama Kaydı</div>
                        <div className="text-[#009E73] font-semibold">Arşivli ✓</div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Kilitli / açık "Yapı ruhsatı ver" düğmesi ve zorunlu hover uyarısı */}
                <div
                  className="relative"
                  onMouseEnter={() => {
                    if (!infraReady) setShowLockedTooltip(true);
                  }}
                  onMouseLeave={() => setShowLockedTooltip(false)}
                >
                  {!infraReady && showLockedTooltip && (
                    <div
                      role="tooltip"
                      className="absolute -top-12 right-0 left-0 z-20 rounded-lg bg-slate-900 px-3 py-2 text-center text-xs font-semibold text-white shadow-lg"
                    >
                      Altyapı Hazır Belgesi olmadan yapı ruhsatı verilemez.
                    </div>
                  )}

                  <button
                    type="button"
                    disabled={!infraReady || permitGranted}
                    onClick={onGrantPermit}
                    title={
                      !infraReady
                        ? 'Altyapı Hazır Belgesi olmadan yapı ruhsatı verilemez.'
                        : 'Yapı ruhsatı ver ve 3 yıllık yapılaşmayı başlat'
                    }
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition-colors ${
                      permitGranted
                        ? 'cursor-default border border-emerald-400 bg-emerald-100 text-emerald-900'
                        : infraReady
                          ? 'bg-[#009E73] text-white shadow-sm hover:bg-[#007f5d]'
                          : 'cursor-not-allowed border border-slate-300 bg-slate-200 text-slate-500'
                    }`}
                  >
                    {permitGranted ? (
                      <>
                        <Building2 className="h-5 w-5" aria-hidden="true" />
                        Yapı ruhsatı verildi — Binalar parsel ucundan bağlanıyor
                      </>
                    ) : infraReady ? (
                      <>
                        <Unlock className="h-5 w-5" aria-hidden="true" />
                        Yapı ruhsatı ver
                      </>
                    ) : (
                      <>
                        <Lock className="h-5 w-5" aria-hidden="true" />
                        Yapı ruhsatı ver (Kilitli)
                      </>
                    )}
                  </button>

                  {!infraReady && (
                    <p className="mt-1.5 text-center text-xs font-semibold text-[#D55E00]">
                      Altyapı Hazır Belgesi olmadan yapı ruhsatı verilemez.
                    </p>
                  )}
                </div>

                {/* Ruhsat sonrası Yıl 1 / Yıl 2 / Yıl 3 seçici ve 0 kazı vurgusu */}
                {permitGranted && (
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                    <div className="mb-2 flex items-center justify-between text-xs font-bold text-slate-800">
                      <span>Parsellerde Yıllara Göre Yapılaşma</span>
                      <span className="text-[#009E73]">
                        {
                          buildableParcels.filter(
                            (p) =>
                              p.buildYear !== null &&
                              p.buildYear <= activeBuildYear,
                          ).length
                        }{' '}
                        / {buildableParcels.length} bina bağlı
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {[1, 2, 3].map((year) => (
                        <button
                          key={year}
                          type="button"
                          onClick={() => setActiveBuildYear(year)}
                          className={`rounded-lg border py-1.5 text-xs font-bold transition-colors ${
                            activeBuildYear >= year
                              ? 'border-[#0072B2] bg-[#0072B2] text-white'
                              : 'border-slate-300 bg-white text-slate-600'
                          }`}
                        >
                          Yıl {year}
                        </button>
                      ))}
                    </div>
                    <div className="mt-2.5 flex items-center justify-between rounded-lg border border-emerald-300 bg-white px-3 py-2 text-xs font-bold text-slate-900">
                      <span>Bina bağlantısı için açılan yol kazısı:</span>
                      <span className="text-lg font-extrabold tabular-nums text-[#009E73]">
                        0
                      </span>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Panel içi adım geçiş özeti */}
          <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3 text-xs text-slate-500">
            <span>
              Yapılaşılabilir parsel: <strong>{buildableParcels.length}</strong>{' '}
              (kapalı: {closedParcels.length})
            </span>
            <span>İlerlemek için → tuşunu kullanın</span>
          </div>
        </div>
      </div>

      {/* ADIMLARIN SONU: 5 Yıllık "Bugünkü yöntem / Bizim model" Karşılaştırma Paneli */}
      {step === 7 && (
        <section
          aria-label="5 yıllık yöntem karşılaştırması"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                5 Yıllık Örnek Senaryo: Bugünkü Yöntem vs. Bizim Model
              </h3>
              <p className="text-xs text-slate-600">
                Haritadaki {buildableParcels.length} yeni bina ve bina başına{' '}
                {DEFAULT_COMPARISON_CONFIG.connectionUtilitiesCount} kurumun
                bağlantı kazısı üzerinden hesaplanmıştır.
              </p>
            </div>
            <SampleBadge />
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {/* Bugünkü Yöntem */}
            <div className="rounded-xl border-2 border-orange-200 bg-orange-50/60 p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-base font-extrabold text-[#9a3412]">
                  Bugünkü yöntem (Dağınık kazılar)
                </span>
                <span className="rounded-full bg-[#D55E00] px-2.5 py-0.5 text-xs font-bold text-white">
                  Tekrarlı kazı
                </span>
              </div>
              <p className="mb-3 text-xs text-slate-700">
                {comparisonResult.today.breakdown.mainLines} ayrı ana hat kazısı
                + {comparisonResult.today.breakdown.buildingConnections} bina
                bağlantı kazısı +{' '}
                {comparisonResult.today.breakdown.capacityUpgrade} kapasite
                artırım kazısı
              </p>
              <div className="grid grid-cols-3 gap-2">
                <div className="rounded-lg bg-white p-3 border border-orange-200">
                  <div className="text-[11px] font-semibold text-slate-500">
                    Kazı sayısı
                  </div>
                  <div className="mt-1 text-2xl font-extrabold tabular-nums text-[#D55E00]">
                    {comparisonResult.today.excavations}
                  </div>
                </div>
                <div className="rounded-lg bg-white p-3 border border-orange-200">
                  <div className="text-[11px] font-semibold text-slate-500">
                    Kapalı şerit-gün
                  </div>
                  <div className="mt-1 text-2xl font-extrabold tabular-nums text-[#D55E00]">
                    {comparisonResult.today.laneDays}
                  </div>
                </div>
                <div className="rounded-lg bg-white p-3 border border-orange-200">
                  <div className="text-[11px] font-semibold text-slate-500">
                    Tahmini maliyet
                  </div>
                  <div className="mt-1 text-lg font-extrabold tabular-nums text-[#D55E00]">
                    {formatCurrencyTL(comparisonResult.today.estimatedCostTL)}
                  </div>
                </div>
              </div>
            </div>

            {/* Bizim Model */}
            <div className="rounded-xl border-2 border-emerald-300 bg-emerald-50/70 p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-base font-extrabold text-emerald-950">
                  Bizim model ({PROJECT_CONFIG.projectName})
                </span>
                <span className="rounded-full bg-[#009E73] px-2.5 py-0.5 text-xs font-bold text-white">
                  Tek ortak kazı
                </span>
              </div>
              <p className="mb-3 text-xs text-slate-700">
                Tek seferlik ortak kazı; tüm binalar parsel sınırındaki hazır
                uçtan bağlanır, yol 5 yıl boyunca bir daha kazılmaz.
              </p>
              <div className="grid grid-cols-3 gap-2">
                <div className="rounded-lg bg-white p-3 border border-emerald-200">
                  <div className="text-[11px] font-semibold text-slate-500">
                    Kazı sayısı
                  </div>
                  <div className="mt-1 text-2xl font-extrabold tabular-nums text-[#009E73]">
                    {comparisonResult.model.excavations}
                  </div>
                </div>
                <div className="rounded-lg bg-white p-3 border border-emerald-200">
                  <div className="text-[11px] font-semibold text-slate-500">
                    Kapalı şerit-gün
                  </div>
                  <div className="mt-1 text-2xl font-extrabold tabular-nums text-[#009E73]">
                    {comparisonResult.model.laneDays}
                  </div>
                </div>
                <div className="rounded-lg bg-white p-3 border border-emerald-200">
                  <div className="text-[11px] font-semibold text-slate-500">
                    Tahmini maliyet
                  </div>
                  <div className="mt-1 text-lg font-extrabold tabular-nums text-[#009E73]">
                    {formatCurrencyTL(comparisonResult.model.estimatedCostTL)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
