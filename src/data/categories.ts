import { Category } from '../types';
import { categoryPalette } from '../theme/palette';

export const defaultCategories: Category[] = [
  { id: 'cat-food', name: 'Food & Dining', icon: 'fast-food-outline', color: categoryPalette.food, type: 'expense' },
  { id: 'cat-groceries', name: 'Groceries', icon: 'cart-outline', color: categoryPalette.groceries, type: 'expense' },
  { id: 'cat-transport', name: 'Transport', icon: 'car-outline', color: categoryPalette.transport, type: 'expense' },
  { id: 'cat-shopping', name: 'Shopping', icon: 'bag-handle-outline', color: categoryPalette.shopping, type: 'expense' },
  { id: 'cat-entertainment', name: 'Entertainment', icon: 'film-outline', color: categoryPalette.entertainment, type: 'expense' },
  { id: 'cat-health', name: 'Health', icon: 'medkit-outline', color: categoryPalette.health, type: 'expense' },
  { id: 'cat-bills', name: 'Bills & Utilities', icon: 'receipt-outline', color: categoryPalette.bills, type: 'expense' },
  { id: 'cat-housing', name: 'Housing & Rent', icon: 'home-outline', color: categoryPalette.housing, type: 'expense' },
  { id: 'cat-education', name: 'Education', icon: 'school-outline', color: categoryPalette.education, type: 'expense' },
  { id: 'cat-travel', name: 'Travel', icon: 'airplane-outline', color: categoryPalette.travel, type: 'expense' },
  { id: 'cat-personal', name: 'Personal Care', icon: 'sparkles-outline', color: categoryPalette.personal, type: 'expense' },
  { id: 'cat-gifts', name: 'Gifts & Donations', icon: 'gift-outline', color: categoryPalette.gifts, type: 'expense' },
  { id: 'cat-salary', name: 'Salary', icon: 'cash-outline', color: categoryPalette.income, type: 'income' },
  { id: 'cat-investments', name: 'Investments', icon: 'trending-up-outline', color: categoryPalette.investments, type: 'income' },
  { id: 'cat-other-income', name: 'Other Income', icon: 'wallet-outline', color: categoryPalette.income, type: 'income' },
  { id: 'cat-other', name: 'Other', icon: 'ellipsis-horizontal-outline', color: categoryPalette.other, type: 'both' },
];

export function getCategoryById(categories: Category[], id: string): Category {
  return categories.find((c) => c.id === id) ?? categories[categories.length - 1];
}
