/**
 * Ortogonal boru güzergâhını yuvarlatılmış dirseklerle SVG path'e çevirir.
 * Dirsek yarıçapı komşu segmentlerin yarısına kadar kısılır; yerden ısıtma
 * serpantini gibi kısa U dönüşlerinde de bozulmadan çalışır.
 */
export type Point = readonly [number, number];

export function roundedPolyline(points: readonly Point[], radius = 26): string {
  if (points.length < 2) return "";

  const parts: string[] = [`M ${points[0][0]} ${points[0][1]}`];

  for (let i = 1; i < points.length - 1; i += 1) {
    const [px, py] = points[i - 1];
    const [cx, cy] = points[i];
    const [nx, ny] = points[i + 1];

    const inLen = Math.hypot(cx - px, cy - py);
    const outLen = Math.hypot(nx - cx, ny - cy);
    const r = Math.min(radius, inLen / 2, outLen / 2);

    const inUx = (cx - px) / inLen;
    const inUy = (cy - py) / inLen;
    const outUx = (nx - cx) / outLen;
    const outUy = (ny - cy) / outLen;

    const startX = cx - inUx * r;
    const startY = cy - inUy * r;
    const endX = cx + outUx * r;
    const endY = cy + outUy * r;

    parts.push(`L ${round(startX)} ${round(startY)}`);
    parts.push(`Q ${cx} ${cy} ${round(endX)} ${round(endY)}`);
  }

  const last = points[points.length - 1];
  parts.push(`L ${last[0]} ${last[1]}`);
  return parts.join(" ");
}

function round(n: number) {
  return Math.round(n * 100) / 100;
}

/** Polyline'ın (dirsek kısalmaları ihmal edilerek) toplam uzunluğu. */
export function polylineLength(points: readonly Point[]): number {
  let total = 0;
  for (let i = 1; i < points.length; i += 1) {
    total += Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]);
  }
  return total;
}

/* --------------------------------------------------------------------------
 * Sahne geometrisi: 1200 x 700 viewBox içinde bir binanın kesiti.
 * Su, sol alttan şebekeden girer; depo → hidrofor → kolon → daire → ısıtma
 * devresi → yerden ısıtma serpantini sırasıyla yolculuğunu tamamlar.
 * ------------------------------------------------------------------------ */

export const VIEWBOX: { w: number; h: number } = { w: 1200, h: 700 };

export const JOURNEY_POINTS: Point[] = [
  [0, 660],
  [210, 660],
  [210, 625],
  [520, 625],
  [520, 200],
  [790, 200],
  [790, 505],
  [880, 505],
  [1160, 505],
  [1160, 540],
  [900, 540],
  [900, 575],
  [1160, 575],
];

export const JOURNEY_PATH = roundedPolyline(JOURNEY_POINTS, 24);

/**
 * Adım işaretlerinin viewBox koordinatı, güzergâh üzerindeki oranı ve etiketin
 * hangi tarafa açılacağı. `side` elle veriliyor: otomatik kural (sağdaysa sola
 * aç) ilk iki durağın etiketlerini üst üste bindiriyordu.
 */
export const JOURNEY_NODES = [
  { id: "sehir-suyu", at: 0.133, x: 300, y: 625, side: -1 },
  { id: "hidrofor", at: 0.193, x: 450, y: 625, side: 1 },
  { id: "kolon", at: 0.302, x: 520, y: 420, side: 1 },
  { id: "daire", at: 0.445, x: 660, y: 200, side: 1 },
  { id: "isitma", at: 0.569, x: 790, y: 380, side: 1 },
  { id: "test", at: 0.944, x: 1040, y: 575, side: -1 },
] as const;

/** Kat döşemeleri (yatay çizgiler) ve bina kabuğu. */
export const BUILDING = {
  x: 380,
  y: 110,
  w: 820,
  h: 500,
  slabs: [610, 490, 370, 250, 130],
  shaftX: 520,
} as const;
