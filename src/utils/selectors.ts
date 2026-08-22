import { Transaction } from '../types';
import { isInMonth, friendlyDateLabel } from './date';
import { format, parseISO } from 'date-fns';

export function getMonthTransactions(transactions: Transaction[], monthDate: Date): Transaction[] {
  return transactions.filter((t) => isInMonth(t.date, monthDate));
}

export function getTotals(transactions: Transaction[]): { income: number; expense: number } {
  return transactions.reduce(
    (acc, t) => {
      if (t.type === 'income') acc.income += t.amount;
      else acc.expense += t.amount;
      return acc;
    },
    { income: 0, expense: 0 }
  );
}

export function getCategoryBreakdown(
  transactions: Transaction[],
  type: 'expense' | 'income' = 'expense'
): { categoryId: string; total: number }[] {
  const totals = new Map<string, number>();
  transactions
    .filter((t) => t.type === type)
    .forEach((t) => totals.set(t.categoryId, (totals.get(t.categoryId) ?? 0) + t.amount));

  return Array.from(totals.entries())
    .map(([categoryId, total]) => ({ categoryId, total }))
    .sort((a, b) => b.total - a.total);
}

export type TransactionSection = { key: string; title: string; data: Transaction[] };

export function groupTransactionsByDate(transactions: Transaction[]): TransactionSection[] {
  const sorted = [...transactions].sort((a, b) => (a.date < b.date ? 1 : -1));
  const groups = new Map<string, Transaction[]>();

  sorted.forEach((t) => {
    const dayKey = format(parseISO(t.date), 'yyyy-MM-dd');
    if (!groups.has(dayKey)) groups.set(dayKey, []);
    groups.get(dayKey)!.push(t);
  });

  return Array.from(groups.entries()).map(([key, data]) => ({
    key,
    title: friendlyDateLabel(data[0].date),
    data,
  }));
}
