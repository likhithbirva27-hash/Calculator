import React, { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme';
import { ScreenContainer, Text, Card, CategoryIcon, AmountText, TransactionRow, EmptyState, IconButton, Glow } from '../components';
import { DonutChart } from '../components/charts';
import { useStore } from '../store/useStore';
import { getCategoryById } from '../data/categories';
import { getCategoryBreakdown, getMonthTransactions, getTotals } from '../utils/selectors';
import { formatCurrency } from '../utils/currency';
import { monthLabel } from '../utils/date';
import { useAppNavigation } from '../navigation/hooks';

export function HomeScreen() {
  const { colors, space, radius, isDark } = useTheme();
  const navigation = useAppNavigation();
  const transactions = useStore((s) => s.transactions);
  const categories = useStore((s) => s.categories);
  const currency = useStore((s) => s.currency);

  const now = useMemo(() => new Date(), []);
  const monthTx = useMemo(() => getMonthTransactions(transactions, now), [transactions, now]);
  const { income, expense } = useMemo(() => getTotals(monthTx), [monthTx]);
  const balance = income - expense;

  const breakdown = useMemo(() => getCategoryBreakdown(monthTx, 'expense').slice(0, 4), [monthTx]);
  const donutData = breakdown.map((b) => ({
    key: b.categoryId,
    value: b.total,
    color: getCategoryById(categories, b.categoryId).color,
  }));

  const recent = useMemo(
    () => [...transactions].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 5),
    [transactions]
  );

  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={{ padding: space.lg, paddingBottom: space.xxxl }} showsVerticalScrollIndicator={false}>
        <View style={styles.headerRow}>
          <View>
            <Text variant="caption" color={colors.textTertiary}>
              {monthLabel(now)}
            </Text>
            <Text variant="h2" style={{ marginTop: 2 }}>
              Overview
            </Text>
          </View>
          <IconButton name="settings-outline" onPress={() => navigation.navigate('Settings')} />
        </View>

        <View style={{ position: 'relative', marginTop: space.lg }}>
          <Glow
            color={colors.primary}
            size={320}
            opacity={isDark ? 0.55 : 0.3}
            style={{ top: -70, left: '50%', transform: [{ translateX: -160 }] }}
          />
          <Card style={[styles.balanceCard, { backgroundColor: colors.primary }]} elevated>
            <Text variant="caption" color={colors.onPrimarySoft}>
              Balance this month
            </Text>
            <Text variant="display" color={colors.onPrimary} style={{ marginTop: 4 }}>
              {formatCurrency(balance, currency)}
            </Text>
            <View style={[styles.statsRow, { marginTop: space.lg }]}>
              <View style={styles.statItem}>
                <View style={styles.statLabelRow}>
                  <Ionicons name="arrow-down-circle" size={16} color={colors.onPrimarySoft} />
                  <Text variant="small" color={colors.onPrimarySoft} style={{ marginLeft: 4 }}>
                    Income
                  </Text>
                </View>
                <Text variant="bodyLarge" weight="bold" color={colors.onPrimary} style={{ marginTop: 2 }}>
                  {formatCurrency(income, currency)}
                </Text>
              </View>
              <View style={[styles.statDivider, { backgroundColor: colors.onPrimaryFaint }]} />
              <View style={styles.statItem}>
                <View style={styles.statLabelRow}>
                  <Ionicons name="arrow-up-circle" size={16} color={colors.onPrimarySoft} />
                  <Text variant="small" color={colors.onPrimarySoft} style={{ marginLeft: 4 }}>
                    Expenses
                  </Text>
                </View>
                <Text variant="bodyLarge" weight="bold" color={colors.onPrimary} style={{ marginTop: 2 }}>
                  {formatCurrency(expense, currency)}
                </Text>
              </View>
            </View>
          </Card>
        </View>

        <View style={[styles.sectionHeader, { marginTop: space.xl }]}>
          <Text variant="h3">Spending breakdown</Text>
          <Pressable onPress={() => navigation.navigate('Analytics')}>
            <Text variant="caption" weight="bold" color={colors.primary}>
              See all
            </Text>
          </Pressable>
        </View>

        {breakdown.length === 0 ? (
          <Card style={{ marginTop: space.sm }}>
            <EmptyState icon="pie-chart-outline" title="No expenses yet" subtitle="Add a transaction to see your breakdown" />
          </Card>
        ) : (
          <Card style={[styles.breakdownCard, { marginTop: space.sm }]}>
            <DonutChart data={donutData} size={112} strokeWidth={16} />
            <View style={{ flex: 1, marginLeft: space.md }}>
              {breakdown.map((b) => {
                const cat = getCategoryById(categories, b.categoryId);
                const pct = expense > 0 ? Math.round((b.total / expense) * 100) : 0;
                return (
                  <View key={b.categoryId} style={styles.legendRow}>
                    <View style={[styles.legendDot, { backgroundColor: cat.color }]} />
                    <Text variant="caption" style={{ flex: 1 }} numberOfLines={1}>
                      {cat.name}
                    </Text>
                    <Text variant="caption" weight="bold" color={colors.textSecondary}>
                      {pct}%
                    </Text>
                  </View>
                );
              })}
            </View>
          </Card>
        )}

        <View style={[styles.sectionHeader, { marginTop: space.xl }]}>
          <Text variant="h3">Recent transactions</Text>
          <Pressable onPress={() => navigation.navigate('Transactions')}>
            <Text variant="caption" weight="bold" color={colors.primary}>
              See all
            </Text>
          </Pressable>
        </View>

        <Card style={{ marginTop: space.sm }}>
          {recent.length === 0 ? (
            <EmptyState icon="receipt-outline" title="No transactions yet" subtitle="Tap + to add your first expense" />
          ) : (
            recent.map((t, i) => (
              <View key={t.id}>
                <TransactionRow
                  transaction={t}
                  category={getCategoryById(categories, t.categoryId)}
                  currency={currency}
                  onPress={() => navigation.navigate('TransactionForm', { transactionId: t.id })}
                />
                {i < recent.length - 1 && <View style={[styles.separator, { backgroundColor: colors.border }]} />}
              </View>
            ))
          )}
        </Card>
      </ScrollView>

      <Pressable
        onPress={() => navigation.navigate('TransactionForm', {})}
        style={[styles.fab, { backgroundColor: colors.primary, borderRadius: radius.pill, shadowColor: colors.shadow }]}
      >
        <Ionicons name="add" size={28} color={colors.onPrimary} />
      </Pressable>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  balanceCard: {
    borderWidth: 0,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statItem: {
    flex: 1,
  },
  statLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statDivider: {
    width: 1,
    height: 32,
    marginHorizontal: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  breakdownCard: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  separator: {
    height: StyleSheet.hairlineWidth,
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 1,
    shadowRadius: 16,
    elevation: 6,
  },
});
