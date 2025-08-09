'use client';

import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { FinancialData } from '@/types/financial';
import { Card, CardContent, CardHeader, Stack, Box, Typography, FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import * as React from 'react';
import { formatYi, formatYearMonth, toYi } from '@/lib/format';

interface FinancialChartProps {
  data: FinancialData[];
  timeRange: '5Y' | '3Y' | '1Y';
  onTimeRangeChange?: (v: '5Y' | '3Y' | '1Y') => void;
}

interface TooltipProps {
  active?: boolean;
  payload?: Array<{
    name: string;
    value: number;
    color: string;
    payload: FinancialData & { yearMonthLabel: string };
  }>;
  label?: string;
}

export default function FinancialChart({ data, timeRange, onTimeRangeChange }: FinancialChartProps) {
  const months = timeRange === '1Y' ? 12 : timeRange === '3Y' ? 36 : 60;

  const normalized = React.useMemo(() => {
    const formatted = data.map(item => ({
      ...item,
      yearMonthLabel: formatYearMonth(item.yearMonth, true),
    }));
    return formatted.slice(-months);
  }, [data, months]);

  const formatYAxisTick = (value: number) => `${toYi(value).toLocaleString('zh-TW', { maximumFractionDigits: 2 })} 千元`;

  const CustomTooltip = ({ active, payload }: TooltipProps) => {
    if (active && payload && payload.length) {
      const p = payload[0].payload as FinancialData & { yearMonthLabel: string };
      const yearMonth = p.yearMonth; // "202011" format
      const year = yearMonth.slice(0, 4);
      const month = yearMonth.slice(4, 6);
      const displayText = `${year}${month}的月均价 = ${formatYi(p.monthlyRevenue)}`;
      
      return (
        <Box sx={{ bgcolor: 'grey.800', color: 'white', p: 1.5, borderRadius: 1, boxShadow: 2 }}>
          <Typography variant="body2" sx={{ color: 'white' }}>
            {displayText}
          </Typography>
        </Box>
      );
    }
    return null;
  };

  return (
    <Card elevation={0} sx={{ mb: 3 }}>
      <CardHeader
        title={<Typography variant="h6" fontWeight={700}>每月營收</Typography>}
        action={
          <FormControl size="small" sx={{ minWidth: 120 }}>
            <InputLabel id="time-range-label">時間範圍</InputLabel>
            <Select
              labelId="time-range-label"
              label="時間範圍"
              value={timeRange}
              onChange={(e) => onTimeRangeChange?.(e.target.value as '5Y' | '3Y' | '1Y')}
            >
              <MenuItem value="5Y">近5年</MenuItem>
              <MenuItem value="3Y">近3年</MenuItem>
              <MenuItem value="1Y">近1年</MenuItem>
            </Select>
          </FormControl>
        }
      />
      <CardContent>
        <Stack direction="row" spacing={3} sx={{ mb: 2 }}>
          <Stack direction="row" alignItems="center" spacing={1}>
            <Box sx={{ width: 12, height: 12, bgcolor: 'warning.light', borderRadius: 0.5 }} />
                               <Typography variant="body2">每月營收（千元）</Typography>
          </Stack>
          <Stack direction="row" alignItems="center" spacing={1}>
            <Box sx={{ width: 12, height: 12, bgcolor: 'error.main', borderRadius: 0.5 }} />
            <Typography variant="body2">單月營收年增率（%）</Typography>
          </Stack>
        </Stack>
        <Box sx={{ width: '100%', height: 320 }}>
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={normalized} margin={{ left: 60, right: 60, top: 20, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="yearMonthLabel" tick={{ fontSize: 12 }} interval="preserveStartEnd" />
              <YAxis yAxisId="left" tick={{ fontSize: 12 }} tickFormatter={formatYAxisTick} />
              <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 12 }} label={{ value: '%', angle: 90, position: 'insideRight', style: { textAnchor: 'middle' } }} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Bar yAxisId="left" dataKey="monthlyRevenue" fill="#fbbf24" name="每月營收" radius={[2, 2, 0, 0]} />
              <Line yAxisId="right" type="monotone" dataKey="yearOverYearGrowth" stroke="#ef4444" strokeWidth={2} dot={false} name="單月營收年增率 (%)" />
            </ComposedChart>
          </ResponsiveContainer>
        </Box>
      </CardContent>
    </Card>
  );
}
