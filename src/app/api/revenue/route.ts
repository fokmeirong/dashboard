import { NextRequest, NextResponse } from 'next/server';
import { fetchFinMind, getStartDateByYears, toYearMonth } from '@/lib/finmind';

// GET /api/revenue?stock_id=2330&years=5
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const stockId = searchParams.get('stock_id');
  const years = Number(searchParams.get('years') || 5);

  if (!stockId) {
    return NextResponse.json({ error: 'stock_id is required' }, { status: 400 });
  }

  try {
    const startDate = getStartDateByYears(years + 1); // 为了能计算第一年的同比，多取一年
    const result = await fetchFinMind<{
      date: string;
      data_id?: string;
      stock_id?: string;
      revenue: number;
      MoM?: number;
      YoY?: number;
      yoy?: number;
    }>({
      dataset: 'TaiwanStockMonthRevenue',
      data_id: stockId,
      start_date: startDate,
    });

    // 按日期升序
    const sorted = result.data
      .filter((r) => r && r.date && typeof r.revenue === 'number')
      .sort((a, b) => a.date.localeCompare(b.date));

    // 构建 yearMonth -> revenue 映射，用于计算同比
    const ymToRevenue = new Map<string, number>();

    const mapped = sorted.map((row) => {
      const ym = toYearMonth(row.date);
      const revenue = row.revenue;
      ymToRevenue.set(ym, revenue);

      // 使用公式：(本月营收/去年同月营收 - 1) * 100%
      const year = Number(ym.slice(0, 4));
      const month = ym.slice(4, 6);
      const lastYearKey = `${year - 1}${month}`;
      const lastRevenue = ymToRevenue.get(lastYearKey);
      
      let yoyValue: number;
      if (Number.isFinite(lastRevenue) && (lastRevenue as number) > 0) {
        // 使用图片中的公式：(本月营收/去年同月营收 - 1) * 100%
        yoyValue = ((revenue / (lastRevenue as number)) - 1) * 100;
      } else {
        yoyValue = 0;
      }

      return {
        yearMonth: ym,
        monthlyRevenue: revenue,
        yearOverYearGrowth: Math.round((yoyValue as number) * 100) / 100,
      };
    });

    // 仅返回请求的年份范围
    const minYm = toYearMonth(getStartDateByYears(years));
    const data = mapped.filter((d) => d.yearMonth >= minYm);

    return NextResponse.json({ stockId, data });
  } catch (e: unknown) {
    return NextResponse.json({ error: e instanceof Error ? e.message : 'Unknown error' }, { status: 500 });
  }
}
