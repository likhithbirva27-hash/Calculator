import { useEffect, useState } from 'react';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Budget, Category, CurrencyCode, ThemeMode, Transaction } from '../types';
import { defaultCategories } from '../data/categories';
import { generateSeedBudgets, generateSeedTransactions } from '../data/seed';
import { generateId } from '../utils/id';

type StoreState = {
  hasOnboarded: boolean;
  currency: CurrencyCode;
  themeMode: ThemeMode;
  categories: Category[];
  transactions: Transaction[];
  budgets: Budget[];

  completeOnboarding: (currency: CurrencyCode) => void;
  setCurrency: (currency: CurrencyCode) => void;
  setThemeMode: (mode: ThemeMode) => void;

  addTransaction: (input: Omit<Transaction, 'id' | 'createdAt'>) => void;
  updateTransaction: (id: string, input: Partial<Omit<Transaction, 'id' | 'createdAt'>>) => void;
  deleteTransaction: (id: string) => void;

  addCategory: (input: Omit<Category, 'id' | 'isCustom'>) => void;
  deleteCategory: (id: string) => void;

  upsertBudget: (input: Omit<Budget, 'id'> & { id?: string }) => void;
  deleteBudget: (id: string) => void;

  resetAllData: () => void;
};

const initialState = {
  hasOnboarded: false,
  currency: 'USD' as CurrencyCode,
  themeMode: 'system' as ThemeMode,
  categories: defaultCategories,
  transactions: [] as Transaction[],
  budgets: [] as Budget[],
};

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      ...initialState,

      completeOnboarding: (currency) =>
        set({
          hasOnboarded: true,
          currency,
          transactions: generateSeedTransactions(),
          budgets: generateSeedBudgets(),
        }),

      setCurrency: (currency) => set({ currency }),
      setThemeMode: (themeMode) => set({ themeMode }),

      addTransaction: (input) =>
        set({
          transactions: [
            { ...input, id: generateId(), createdAt: new Date().toISOString() },
            ...get().transactions,
          ],
        }),

      updateTransaction: (id, input) =>
        set({
          transactions: get().transactions.map((t) => (t.id === id ? { ...t, ...input } : t)),
        }),

      deleteTransaction: (id) =>
        set({ transactions: get().transactions.filter((t) => t.id !== id) }),

      addCategory: (input) =>
        set({
          categories: [...get().categories, { ...input, id: generateId(), isCustom: true }],
        }),

      deleteCategory: (id) =>
        set({ categories: get().categories.filter((c) => c.id !== id) }),

      upsertBudget: (input) =>
        set((state) => {
          if (input.id) {
            return {
              budgets: state.budgets.map((b) => (b.id === input.id ? { ...b, ...input, id: input.id! } : b)),
            };
          }
          const existing = state.budgets.find((b) => b.categoryId === input.categoryId);
          if (existing) {
            return {
              budgets: state.budgets.map((b) =>
                b.categoryId === input.categoryId ? { ...b, limit: input.limit, period: input.period } : b
              ),
            };
          }
          return { budgets: [...state.budgets, { ...input, id: generateId() }] };
        }),

      deleteBudget: (id) => set({ budgets: get().budgets.filter((b) => b.id !== id) }),

      resetAllData: () => set({ ...initialState }),
    }),
    {
      name: 'expense-tracker-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

export function useHydrated(): boolean {
  const [hydrated, setHydrated] = useState(useStore.persist.hasHydrated());

  useEffect(() => {
    const unsub = useStore.persist.onFinishHydration(() => setHydrated(true));
    if (useStore.persist.hasHydrated()) setHydrated(true);
    return unsub;
  }, []);

  return hydrated;
}
