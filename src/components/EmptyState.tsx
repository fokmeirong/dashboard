"use client";

import { Card, CardContent, Typography, Box, CircularProgress, Stack } from "@mui/material";

export default function EmptyState({ text }: { text?: string }) {
  return (
    <Card elevation={0} sx={{ mb: 3 }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 320 }}>
          {text ? (
            <Typography variant="body2" color="text.secondary">{text}</Typography>
          ) : (
            <Stack direction="row" spacing={2} alignItems="center">
              <CircularProgress size={32} sx={{ color: 'grey.500' }} />
              <Typography variant="body2" color="text.secondary">加載中...</Typography>
            </Stack>
          )}
        </Box>
      </CardContent>
    </Card>
  );
}
