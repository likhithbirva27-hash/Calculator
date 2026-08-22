import { Transaction, Budget } from '../types';
import { generateId } from '../utils/id';
import { subDays, format } from 'date-fns';

type SeedItem = {
  daysAgo: number;
  amount: number;
  categoryId: string;
  note: string;
  type: 'expense' | 'income';
};

const seedItems: SeedItem[] = [
  { daysAgo: 1, amount: 12.5, categoryId: 'cat-food', note: 'Coffee & bagel', type: 'expense' },
  { daysAgo: 1, amount: 42.0, categoryId: 'cat-groceries', note: 'Weekly groceries', type: 'expense' },
  { daysAgo: 2, amount: 8.75, categoryId: 'cat-transport', note: 'Ride share', type: 'expense' },
  { daysAgo: 3, amount: 65.2, categoryId: 'cat-shopping', note: 'New running shoes', type: 'expense' },
  { daysAgo: 4, amount: 15.0, categoryId: 'cat-entertainment', note: 'Movie tickets', type: 'expense' },
  { daysAgo: 5, amount: 120.0, categoryId: 'cat-bills', note: 'Electricity bill', type: 'expense' },
  { daysAgo: 6, amount: 33.4, categoryId: 'cat-food', note: 'Dinner with friends', type: 'expense' },
  { daysAgo: 7, amount: 9.99, categoryId: 'cat-entertainment', note: 'Streaming subscription', type: 'expense' },
  { daysAgo: 8, amount: 55.0, categoryId: 'cat-health', note: 'Pharmacy', type: 'expense' },
  { daysAgo: 9, amount: 21.3, categoryId: 'cat-transport', note: 'Fuel top-up', type: 'expense' },
  { daysAgo: 10, amount: 78.0, categoryId: 'cat-groceries', note: 'Grocery run', type: 'expense' },
  { daysAgo: 11, amount: 18.5, categoryId: 'cat-personal', note: 'Haircut', type: 'expense' },
  { daysAgo: 12, amount: 250.0, categoryId: 'cat-housing', note: 'Internet & utilities', type: 'expense' },
  { daysAgo: 13, amount: 44.0, categoryId: 'cat-food', note: 'Takeout', type: 'expense' },
  { daysAgo: 14, amount: 3200, categoryId: 'cat-salary', note: 'Monthly salary', type: 'income' },
  { daysAgo: 15, amount: 12.0, categoryId: 'cat-transport', note: 'Metro card top-up', type: 'expense' },
  { daysAgo: 16, amount: 90.0, categoryId: 'cat-shopping', note: 'Home decor', type: 'expense' },
  { daysAgo: 18, amount: 25.0, categoryId: 'cat-gifts', note: 'Birthday gift', type: 'expense' },
  { daysAgo: 20, amount: 60.0, categoryId: 'cat-entertainment', note: 'Concert', type: 'expense' },
  { daysAgo: 21, amount: 150.0, categoryId: 'cat-investments', note: 'Dividend payout', type: 'income' },
  { daysAgo: 22, amount: 38.2, categoryId: 'cat-groceries', note: 'Grocery run', type: 'expense' },
  { daysAgo: 24, amount: 14.0, categoryId: 'cat-food', note: 'Lunch', type: 'expense' },
  { daysAgo: 26, amount: 95.0, categoryId: 'cat-bills', note: 'Phone bill', type: 'expense' },
  { daysAgo: 28, amount: 220.0, categoryId: 'cat-travel', note: 'Weekend trip fuel & stay', type: 'expense' },
  { daysAgo: 32, amount: 40.0, categoryId: 'cat-education', note: 'Online course', type: 'expense' },
  { daysAgo: 35, amount: 3200, categoryId: 'cat-salary', note: 'Monthly salary', type: 'income' },
  { daysAgo: 38, amount: 60.0, categoryId: 'cat-food', note: 'Dinner out', type: 'expense' },
  { daysAgo: 42, amount: 70.0, categoryId: 'cat-groceries', note: 'Grocery run', type: 'expense' },
  { daysAgo: 46, amount: 130.0, categoryId: 'cat-shopping', note: 'Clothing', type: 'expense' },
  { daysAgo: 50, amount: 300.0, categoryId: 'cat-housing', note: 'Rent top-up', type: 'expense' },
  { daysAgo: 55, amount: 3200, categoryId: 'cat-salary', note: 'Monthly salary', type: 'income' },
  { daysAgo: 60, amount: 45.0, categoryId: 'cat-health', note: 'Gym membership', type: 'expense' },
  { daysAgo: 65, amount: 22.0, categoryId: 'cat-food', note: 'Coffee runs', type: 'expense' },
  { daysAgo: 70, amount: 88.0, categoryId: 'cat-transport', note: 'Car service', type: 'expense' },
];

export function generateSeedTransactions(): Transaction[] {
  const now = new Date();
  return seedItems.map((item) => {
    const date = subDays(now, item.daysAgo);
    return {
      id: generateId(),
      amount: item.amount,
      type: item.type,
      categoryId: item.categoryId,
      note: item.note,
      date: format(date, "yyyy-MM-dd'T'HH:mm:ss.SSSxxx"),
      createdAt: date.toISOString(),
    };
  });
}

export function generateSeedBudgets(): Budget[] {
  return [
    { id: generateId(), categoryId: 'cat-food', limit: 350, period: 'monthly' },
    { id: generateId(), categoryId: 'cat-groceries', limit: 300, period: 'monthly' },
    { id: generateId(), categoryId: 'cat-transport', limit: 120, period: 'monthly' },
    { id: generateId(), categoryId: 'cat-shopping', limit: 200, period: 'monthly' },
    { id: generateId(), categoryId: 'cat-entertainment', limit: 100, period: 'monthly' },
    { id: generateId(), categoryId: 'cat-bills', limit: 250, period: 'monthly' },
  ];
}
