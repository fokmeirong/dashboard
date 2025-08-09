'use client';

import { CompanyInfo } from '@/types/financial';
import { Paper, Stack, Typography, Chip } from '@mui/material';

interface CompanyHeaderProps {
  company: CompanyInfo;
}

export default function CompanyHeader({ company }: CompanyHeaderProps) {
  return (
    <Paper elevation={0} sx={{ p: 3, mb: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <Stack spacing={0.5}>
          <Typography variant="h5" fontWeight={700}>
            {company.name} ({company.code})
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {company.market === 'TW' ? '台灣證券交易所' : '美國證券交易所'}
          </Typography>
        </Stack>
        <Stack spacing={0.5} alignItems="flex-end">
          <Typography variant="caption" color="text.secondary">股票代碼</Typography>
          <Chip label={company.code} color="primary" variant="outlined" />
        </Stack>
      </Stack>
    </Paper>
  );
}
