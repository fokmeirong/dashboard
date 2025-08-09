export const YI_DIVISOR = 1e3; // 1 千元 = 1,000

export function toYi(value: number): number {
  return value / YI_DIVISOR;
}

export function formatYi(value: number, fractionDigits = 2): string {
  return `${toYi(value).toLocaleString('zh-TW', { maximumFractionDigits: fractionDigits, minimumFractionDigits: 0 })} 千元`;
}

export function formatPercent(value: number, fractionDigits = 2): string {
  return `${value.toFixed(fractionDigits)} %`;
}

export function formatYearMonth(yearMonth: string, withSlash = true): string {
  const y = yearMonth.slice(0, 4);
  const m = yearMonth.slice(4, 6);
  return withSlash ? `${y}/${m}` : `${y}${m}`;
}

