import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { addMonths } from 'date-fns';
import { useTheme } from '../theme';
import { ScreenContainer, Text, Card, EmptyState, ProgressBar } from '../components';
import { DonutChart, BarChart } from '../components/charts';
import { useStore } from '../store/useStore';
import { getCategoryById } from '../data/categories';
import { getCategoryBreakdown, getMonthTransactions, getTotals } from '../utils/selectors';
import { formatCurrency } from '../utils/currency';
import { lastNMonths, monthLabel, monthShortLabel } from '../utils/date';

export function AnalyticsScreen() {
  const { colors, space, radius } = useTheme();
  const transactions = useStore((s) => s.transactions);
  const categories = useStore((s) => s.categories);
  const currency = useStore((s) => s.currency);

  const [selectedMonth, setSelectedMonth] = useState(new Date());
  const isCurrentMonth = monthLabel(selectedMonth) === monthLabel(new Date());

  const monthTx = useMemo(() => getMonthTransactions(transactions, selectedMonth), [transactions, selectedMonth]);
  const { income, expense } = useMemo(() => getTotals(monthTx), [monthTx]);
  const breakdown = useMemo(() => getCategoryBreakdown(monthTx, 'expense'), [monthTx]);

  const donutData = breakdown.map((b) => ({
    key: b.categoryId,
    value: b.total,
    color: getCategoryById(categories, b.categoryId).color,
  }));

  const trendMonths = useMemo(() => lastNMonths(6, selectedMonth), [selectedMonth]);
  const trendData = trendMonths.map((m) => {
    const tx = getMonthTransactions(transactions, m);
    const { expense: monthExpense } = getTotals(tx);
    return {
      key: m.toISOString(),
      label: monthShortLabel(m),
      value: monthExpense,
      highlighted: monthLabel(m) === monthLabel(selectedMonth),
    };
  });

  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={{ padding: space.lg, paddingBottom: space.xxxl }} showsVerticalScrollIndicator={false}>
        <Text variant="h2">Analytics</Text>

        <View style={[styles.monthSelector, { marginTop: space.lg }]}>
          <Pressable
            onPress={() => setSelectedMonth((m) => addMonths(m, -1))}
            style={[styles.monthArrow, { backgroundColor: colors.surfaceAlt, borderRadius: radius.pill }]}
          >
            <Ionicons name="chevron-back" size={18} color={colors.textPrimary} />
          </Pressable>
          <Text variant="bodyLarge" weight="bold">
            {monthLabel(selectedMonth)}
          </Text>
          <Pressable
            disabled={isCurrentMonth}
            onPress={() => setSelectedMonth((m) => addMonths(m, 1))}
            style={[
              styles.monthArrow,
              { backgroundColor: colors.surfaceAlt, borderRadius: radius.pill, opacity: isCurrentMonth ? 0.3 : 1 },
            ]}
          >
            <Ionicons name="chevron-forward" size={18} color={colors.textPrimary} />
          </Pressable>
        </View>

        <Card style={{ marginTop: space.lg, alignItems: 'center' }}>
          {breakdown.length === 0 ? (
            <EmptyState icon="pie-chart-outline" title="No spending data" subtitle="This month has no expenses recorded" />
          ) : (
            <>
              <DonutChart
                data={donutData}
                size={180}
                strokeWidth={24}
                centerLabel={formatCurrency(expense, currency)}
                centerSubLabel="Total spent"
              />
              <View style={[styles.incomeRow, { marginTop: space.lg }]}>
                <View style={styles.incomeItem}>
                  <Text variant="small" color={colors.textTertiary}>Income</Text>
                  <Text variant="bodyMedium" weight="bold" color={colors.success}>
                    {formatCurrency(income, currency)}
                  </Text>
                </View>
                <View style={styles.incomeItem}>
                  <Text variant="small" color={colors.textTertiary}>Expenses</Text>
                  <Text variant="bodyMedium" weight="bold">
                    {formatCurrency(expense, currency)}
                  </Text>
                </View>
                <View style={styles.incomeItem}>
                  <Text variant="small" color={colors.textTertiary}>Net</Text>
                  <Text variant="bodyMedium" weight="bold" color={income - expense >= 0 ? colors.success : colors.danger}>
                    {formatCurrency(income - expense, currency)}
                  </Text>
                </View>
              </View>
            </>
          )}
        </Card>

        <Text variant="h3" style={{ marginTop: space.xl }}>
          6-month trend
        </Text>
        <Card style={{ marginTop: space.sm }}>
          <BarChart data={trendData} formatValue={(v) => formatCurrency(v, currency)} />
        </Card>

        {breakdown.length > 0 && (
          <>
            <Text variant="h3" style={{ marginTop: space.xl }}>
              Top categories
            </Text>
            <Card style={{ marginTop: space.sm }}>
              {breakdown.map((b, i) => {
                const cat = getCategoryById(categories, b.categoryId);
                const pct = expense > 0 ? b.total / expense : 0;
                return (
                  <View key={b.categoryId} style={{ marginBottom: i < breakdown.length - 1 ? space.md : 0 }}>
                    <View style={styles.topCategoryRow}>
                      <Text variant="bodyMedium" weight="semiBold">
                        {cat.name}
                      </Text>
                      <Text variant="bodyMedium" weight="bold" color={colors.textSecondary}>
                        {formatCurrency(b.total, currency)}
                      </Text>
                    </View>
                    <View style={{ marginTop: 6 }}>
                      <ProgressBar progress={pct} color={cat.color} />
                    </View>
                  </View>
                );
              })}
            </Card>
          </>
        )}
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  monthSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  monthArrow: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  incomeRow: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-around',
  },
  incomeItem: {
    alignItems: 'center',
  },
  topCategoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
