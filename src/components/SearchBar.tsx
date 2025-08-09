'use client';

import { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import {
  Box,
  Autocomplete,
  TextField,
  InputAdornment,
  Paper,
  CircularProgress,
  Typography,
  Stack
} from '@mui/material';

interface StockOption {
  code: string;
  name: string;
  label: string; // for display: "2330 台積電"
}

interface SearchBarProps {
  onSearch: (query: string) => void;
  placeholder?: string;
  loading?: boolean;
}

export default function SearchBar({ 
  onSearch, 
  placeholder = '輸入台/美股代號, 查看公司價值', 
  loading = false 
}: SearchBarProps) {
  const [options, setOptions] = useState<StockOption[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [searchLoading, setSearchLoading] = useState(false);

  // 搜索股票数据
  const searchStocks = async (query: string) => {
    try {
      setSearchLoading(true);
      const res = await fetch(`/api/company?q=${encodeURIComponent(query)}`);
      if (res.ok) {
        const json = await res.json();
        const stockOptions: StockOption[] = json.data.map((item: { code: string; name: string }) => ({
          code: item.code,
          name: item.name,
          label: `${item.code} ${item.name}`
        }));
        setOptions(stockOptions);
      }
    } catch (error) {
      console.error('Failed to search stocks:', error);
      setOptions([]);
    } finally {
      setSearchLoading(false);
    }
  };

  // 加载所有股票数据（用于总览）
  const loadAllStocks = async () => {
    try {
      setSearchLoading(true);
      const res = await fetch('/api/company?q=');
      if (res.ok) {
        const json = await res.json();
        const stockOptions: StockOption[] = json.data.map((item: { code: string; name: string }) => ({
          code: item.code,
          name: item.name,
          label: `${item.code} ${item.name}`
        }));
        setOptions(stockOptions);
      }
    } catch (error) {
      console.error('Failed to load stocks:', error);
      setOptions([]);
    } finally {
      setSearchLoading(false);
    }
  };

  // 防抖搜索
  useEffect(() => {
    if (!inputValue.trim()) {
      setOptions([]);
      return;
    }

    const timer = setTimeout(() => {
      searchStocks(inputValue);
    }, 300);

    return () => clearTimeout(timer);
  }, [inputValue]);

  const handleSelect = (option: StockOption | null) => {
    if (option && !loading) {
      onSearch(option.code);
    }
  };

  const handleInputSubmit = () => {
    if (inputValue.trim() && !loading) {
      onSearch(inputValue.trim());
    }
  };

  return (
    <Box component={Paper} elevation={0} sx={{ p: 0, width: '580px' }}>
      <Autocomplete
        options={options}
        getOptionLabel={(option) => typeof option === 'string' ? option : option.label}
        value={null}
        inputValue={inputValue}
        onInputChange={(_, newInputValue) => setInputValue(newInputValue)}
        onChange={(_, newValue) => handleSelect(typeof newValue === 'string' ? null : newValue)}
        onOpen={() => {
          if (options.length === 0) {
            loadAllStocks();
          }
        }}
        loading={searchLoading}
        freeSolo
        open={options.length > 0 || searchLoading}
        renderInput={(params) => (
          <TextField
            {...params}
            placeholder={placeholder}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleInputSubmit();
              }
            }}
            InputProps={{
              ...params.InputProps,
              startAdornment: (
                <InputAdornment position="start">
                  <Search size={18} color="#9CA3AF" />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end" sx={{ gap: 1 }}>
                                           {(searchLoading || loading) && (
                           <Stack direction="row" spacing={1} alignItems="center">
                             <CircularProgress size={16} sx={{ color: 'grey.500' }} />
                             <Typography variant="caption" color="text.secondary">加載中...</Typography>
                           </Stack>
                         )}
                  {params.InputProps.endAdornment}
                </InputAdornment>
              ),
            }}
          />
        )}
        renderOption={(props, option) => (
          <Box component="li" {...props} key={option.code}>
            <Box>
              <Typography variant="body2" fontWeight={600}>
                {option.code}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {option.name}
              </Typography>
            </Box>
          </Box>
        )}
        noOptionsText="暫無匹配結果"
        loadingText="搜索中..."
      />
    </Box>
  );
}
