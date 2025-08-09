export interface FinancialData {
  yearMonth: string;
  monthlyRevenue: number;
  yearOverYearGrowth: number;
}

export interface CompanyInfo {
  name: string;
  code: string;
  market: 'TW' | 'US';
}
