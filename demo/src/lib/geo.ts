import { MAP_CONFIG } from '../config';
import type { LocalPoint } from '../types';

const METERS_PER_DEG_LAT = 111030;

/**
 * Yerel metre koordinatını (x: doğu, y: kuzey) src/config.ts içindeki
 * originLat/originLng başlangıç noktasına göre [enlem, boylam] çiftine çevirir.
 */
export function localToLatLng(point: LocalPoint): [number, number] {
  const lat = MAP_CONFIG.originLat + point.y / METERS_PER_DEG_LAT;
  const metersPerDegLng =
    111320 * Math.cos((MAP_CONFIG.originLat * Math.PI) / 180);
  const lng = MAP_CONFIG.originLng + point.x / metersPerDegLng;
  return [lat, lng];
}

export function localPolygonToLatLngs(points: LocalPoint[]): [number, number][] {
  return points.map(localToLatLng);
}

export function rectToLatLngPolygon(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
): [number, number][] {
  return [
    localToLatLng({ x: x1, y: y1 }),
    localToLatLng({ x: x2, y: y1 }),
    localToLatLng({ x: x2, y: y2 }),
    localToLatLng({ x: x1, y: y2 }),
  ];
}

export function getAreaCenterLatLng(): [number, number] {
  return localToLatLng({
    x: MAP_CONFIG.areaWidthMeters / 2,
    y: MAP_CONFIG.areaHeightMeters / 2,
  });
}

export function getAreaBoundsLatLng(): [[number, number], [number, number]] {
  return [
    localToLatLng({ x: -12, y: -12 }),
    localToLatLng({
      x: MAP_CONFIG.areaWidthMeters + 12,
      y: MAP_CONFIG.areaHeightMeters + 12,
    }),
  ];
}
