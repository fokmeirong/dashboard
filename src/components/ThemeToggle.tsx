'use client';

import * as React from 'react';
import { IconButton, Tooltip } from '@mui/material';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import { ColorModeContext } from '@/app/providers';

export default function ThemeToggle() {
  const { mode, toggleColorMode } = React.useContext(ColorModeContext);
  const isDark = mode === 'dark';
  return (
    <Tooltip title={isDark ? '切換為亮色' : '切換為暗色'}>
      <IconButton color="inherit" onClick={toggleColorMode} size="small">
        {isDark ? <LightModeIcon /> : <DarkModeIcon />}
      </IconButton>
    </Tooltip>
  );
}

