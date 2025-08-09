'use client';

import { useEffect, useState } from 'react';
import SearchBar from '@/components/SearchBar';
import CompanyHeader from '@/components/CompanyHeader';
import FinancialChart from '@/components/FinancialChart';
import DataTable from '@/components/DataTable';
import ThemeToggle from '@/components/ThemeToggle';
import ChartSkeleton from '@/components/ChartSkeleton';
import EmptyState from '@/components/EmptyState';
import { CompanyInfo, FinancialData } from '@/types/financial';
import { Container, Box, Paper, Stack } from '@mui/material';

async function fetchRevenue(stockId: string, years: number): Promise<FinancialData[]> {
  const res = await fetch(`/api/revenue?stock_id=${encodeURIComponent(stockId)}&years=${years}`);
  if (!res.ok) throw new Error('Failed to fetch revenue');
  const json = await res.json();
  return json.data as FinancialData[];
}

async function searchCompany(q: string): Promise<CompanyInfo | null> {
  const res = await fetch(`/api/company?q=${encodeURIComponent(q)}`);
  if (!res.ok) return null;
  const json = await res.json();
  const item = (json.data as Array<{ code: string; name: string }>)[0];
  if (!item) return null;
  return { name: item.name, code: item.code, market: 'TW' };
}

export default function Home() {
  const [currentCompany, setCurrentCompany] = useState<CompanyInfo>({ name: '三商壽', code: '2867', market: 'TW' });
  const [financialData, setFinancialData] = useState<FinancialData[]>([]);
  const [timeRange, setTimeRange] = useState<'5Y' | '3Y' | '1Y'>('5Y');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const yearsMap = { '5Y': 5, '3Y': 3, '1Y': 1 } as const;

  const loadData = async (company: CompanyInfo, range: '5Y' | '3Y' | '1Y') => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchRevenue(company.code, yearsMap[range]);
      setFinancialData(data);
    } catch (e: unknown) {
      setFinancialData([]);
      setError(e instanceof Error ? e.message : '');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (query: string) => {
    setLoading(true);
    const company = (await searchCompany(query)) || { name: query, code: query, market: 'TW' };
    setCurrentCompany(company);
    await loadData(company, timeRange);
  };

  const handleTimeRangeChange = async (range: '5Y' | '3Y' | '1Y') => {
    setTimeRange(range);
    await loadData(currentCompany, range);
  };

  useEffect(() => {
    handleSearch('2867');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const showEmpty = !loading && financialData.length === 0;

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <Paper square elevation={0} sx={{ borderBottom: 1, borderColor: 'divider', bgcolor: 'background.paper' }}>
        <Container maxWidth="lg" sx={{ py: 3 }}>
          <Stack direction="row" alignItems="center" spacing={2} justifyContent="space-between">
            <SearchBar onSearch={handleSearch} loading={loading} />
            <ThemeToggle />
          </Stack>
        </Container>
      </Paper>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        <CompanyHeader company={currentCompany} />

        <Box sx={{ mb: 3 }}>
          {loading ? (
            <ChartSkeleton />
          ) : showEmpty ? (
            <EmptyState text={error || undefined} />
          ) : (
            <FinancialChart data={financialData} timeRange={timeRange} onTimeRangeChange={handleTimeRangeChange} />
          )}
        </Box>

        <DataTable data={financialData} loading={loading} timeRange={timeRange} />
      </Container>
    </Box>
  );
}
