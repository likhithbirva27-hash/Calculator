import { TransactionType } from '../types';

export type RootStackParamList = {
  Onboarding: undefined;
  Main: undefined;
  TransactionForm: { transactionId?: string; initialType?: TransactionType } | undefined;
  BudgetForm: { budgetId?: string; categoryId?: string } | undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Transactions: undefined;
  Analytics: undefined;
  Budgets: undefined;
  Settings: undefined;
};
