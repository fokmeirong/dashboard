import { NextRequest, NextResponse } from 'next/server';
import { fetchFinMind } from '@/lib/finmind';

// GET /api/company?q=2330  或 /api/company?q=台積電
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = (searchParams.get('q') || '').trim();

  try {
    const result = await fetchFinMind<{ stock_id: string; stock_name: string }>(
      { dataset: 'TaiwanStockInfo' }
    );

    let matched = result.data;
    
    // 如果有搜索关键词，则过滤
    if (q) {
      matched = result.data
        .filter((row) => row.stock_id.includes(q) || row.stock_name.includes(q))
        .slice(0, 10);
    } else {
      // 否则返回前50个股票作为总览
      matched = result.data.slice(0, 50);
    }

    // 去重：按股票代码去重，保留第一个出现的
    const uniqueMap = new Map();
    matched.forEach((row) => {
      if (!uniqueMap.has(row.stock_id)) {
        uniqueMap.set(row.stock_id, row);
      }
    });

    const formatted = Array.from(uniqueMap.values()).map((row) => ({ 
      code: row.stock_id, 
      name: row.stock_name 
    }));

    return NextResponse.json({ data: formatted });
  } catch (e: unknown) {
    return NextResponse.json({ error: e instanceof Error ? e.message : 'Unknown error' }, { status: 500 });
  }
}
