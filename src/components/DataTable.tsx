'use client';

import { FinancialData } from '@/types/financial';
import { Paper, Table, TableHead, TableRow, TableCell, TableBody, Typography, Box, CircularProgress, Stack } from '@mui/material';
import { formatYi, formatPercent } from '@/lib/format';
import { useEffect, useRef } from 'react';

interface DataTableProps {
  data: FinancialData[];
  loading?: boolean;
  timeRange?: '5Y' | '3Y' | '1Y';
}

export default function DataTable({ data, loading = false, timeRange = '5Y' }: DataTableProps) {
  // 与图表保持一致，显示相同时间范围的所有数据
  const months = timeRange === '1Y' ? 12 : timeRange === '3Y' ? 36 : 60;
  const displayData = data.slice(-months); // 显示与图表相同的数据
  const tableRef = useRef<HTMLDivElement>(null);

  // 当数据加载完成且不处于加载状态时，自动滚动到最右边显示最新数据
  useEffect(() => {
    if (!loading && displayData.length > 0 && tableRef.current) {
      // 延迟一下确保表格已经渲染完成
      setTimeout(() => {
        if (tableRef.current) {
          tableRef.current.scrollLeft = tableRef.current.scrollWidth;
        }
      }, 100);
    }
  }, [displayData, loading]);


    if (loading) {
    return (
      <Paper elevation={0} sx={{ p: 2 }}>
        <Box sx={{ mb: 1 }}>
          <Typography variant="h6" fontWeight={700}>詳細數據</Typography>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 200 }}>
          <Stack direction="row" spacing={2} alignItems="center">
            <CircularProgress size={28} sx={{ color: 'grey.500' }} />
            <Typography variant="body2" color="text.secondary">加載中...</Typography>
          </Stack>
        </Box>
      </Paper>
    );
  }

  return (
    <Paper elevation={0} sx={{ p: 2 }}>
      <Box sx={{ mb: 1 }}>
        <Typography variant="h6" fontWeight={700}>詳細數據</Typography>
      </Box>
      <Box ref={tableRef} sx={{ overflowX: 'auto', maxWidth: '100%' }}>
        <Table size="small" sx={{ minWidth: 800 }}>
          <TableHead>
            <TableRow>
              <TableCell sx={{ bgcolor: 'grey.50', fontWeight: 600 }}>年度月份</TableCell>
              {displayData.map((item, idx) => (
                <TableCell key={idx} align="center" sx={{ bgcolor: 'grey.50', fontWeight: 600, minWidth: 80, whiteSpace: 'nowrap' }}>
                  {item.yearMonth}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow>
              <TableCell sx={{ fontWeight: 600 }}>每月營收（千元）</TableCell>
              {displayData.map((item, idx) => (
                <TableCell key={`rev-${idx}`} align="center" sx={{ minWidth: 100, whiteSpace: 'nowrap' }}>
                  {formatYi(item.monthlyRevenue)}
                </TableCell>
              ))}
            </TableRow>
            <TableRow>
              <TableCell sx={{ fontWeight: 600 }}>單月營收年增率 (%)</TableCell>
              {displayData.map((item, idx) => (
                <TableCell key={`yoy-${idx}`} align="center" sx={{ fontWeight: 600, minWidth: 90, whiteSpace: 'nowrap', color: item.yearOverYearGrowth > 0 ? 'success.main' : item.yearOverYearGrowth < 0 ? 'error.main' : 'text.primary' }}>
                  {formatPercent(item.yearOverYearGrowth)}
                </TableCell>
              ))}
            </TableRow>
          </TableBody>
        </Table>
      </Box>
      <Box sx={{ mt: 1.5 }}>
        <Typography variant="caption" color="text.secondary">圖表單位: 千元、% ; 數據來自公開資訊觀測站</Typography>
      </Box>
    </Paper>
  );
}
