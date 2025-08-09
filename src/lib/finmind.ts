

const FINMIND_ENDPOINT = 'https://api.finmindtrade.com/api/v4/data';

export interface FinMindResponse<T> {
  msg: string;
  status: number;
  data: T[];
}

export async function fetchFinMind<T>(params: Record<string, string>): Promise<FinMindResponse<T>> {
  const url = new URL(FINMIND_ENDPOINT);
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));

  const bearer = process.env.FINMIND_BEARER;
  const legacyToken = process.env.FINMIND_TOKEN;

  const headers: Record<string, string> = { Accept: 'application/json' };
  if (bearer) {
    headers.Authorization = `Bearer ${bearer}`;
  } else if (legacyToken) {
    // 兼容旧的 query token 方式
    url.searchParams.set('token', legacyToken);
  }

  const res = await fetch(url.toString(), { headers, next: { revalidate: 60 } });
  if (!res.ok) {
    throw new Error(`FinMind request failed: ${res.status} ${res.statusText}`);
  }
  return res.json();
}

export function getStartDateByYears(years: number): string {
  const d = new Date();
  d.setFullYear(d.getFullYear() - years);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-01`;
}

export function toYearMonth(dateStr: string): string {
  const [y, m] = dateStr.split('-');
  return `${y}${m}`;
}
