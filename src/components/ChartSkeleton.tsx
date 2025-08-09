"use client";

import { Box, CircularProgress, Typography, Stack } from "@mui/material";

export default function ChartSkeleton() {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 320, mb: 3 }}>
      <Stack direction="row" spacing={2} alignItems="center">
        <CircularProgress size={32} sx={{ color: 'grey.500' }} />
        <Typography variant="body2" color="text.secondary">加載中...</Typography>
      </Stack>
    </Box>
  );
}

