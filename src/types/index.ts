import { Ionicons } from '@expo/vector-icons';

export type TransactionType = 'expense' | 'income';

export type IconName = keyof typeof Ionicons.glyphMap;

export type Category = {
  id: string;
  name: string;
  icon: IconName;
  color: string;
  type: TransactionType | 'both';
  isCustom?: boolean;
};

export type Transaction = {
  id: string;
  amount: number;
  type: TransactionType;
  categoryId: string;
  note: string;
  date: string;
  createdAt: string;
};

export type BudgetPeriod = 'monthly';

export type Budget = {
  id: string;
  categoryId: string;
  limit: number;
  period: BudgetPeriod;
};

export type ThemeMode = 'system' | 'light' | 'dark';

export type CurrencyCode = 'USD' | 'EUR' | 'GBP' | 'INR' | 'JPY' | 'AUD' | 'CAD';
