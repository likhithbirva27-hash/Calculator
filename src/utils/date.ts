import {
  format,
  isToday,
  isYesterday,
  startOfMonth,
  endOfMonth,
  subMonths,
  isWithinInterval,
  parseISO,
} from 'date-fns';

export function friendlyDateLabel(dateISO: string): string {
  const date = parseISO(dateISO);
  if (isToday(date)) return 'Today';
  if (isYesterday(date)) return 'Yesterday';
  return format(date, 'EEEE, MMM d');
}

export function shortDate(dateISO: string): string {
  return format(parseISO(dateISO), 'MMM d, yyyy');
}

export function monthLabel(date: Date): string {
  return format(date, 'MMMM yyyy');
}

export function monthShortLabel(date: Date): string {
  return format(date, 'MMM');
}

export function isInMonth(dateISO: string, monthDate: Date): boolean {
  const date = parseISO(dateISO);
  return isWithinInterval(date, { start: startOfMonth(monthDate), end: endOfMonth(monthDate) });
}

export function lastNMonths(n: number, from: Date = new Date()): Date[] {
  return Array.from({ length: n }, (_, i) => subMonths(from, n - 1 - i));
}

export { startOfMonth, endOfMonth, subMonths, format, parseISO };
