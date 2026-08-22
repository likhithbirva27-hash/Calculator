import React, { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useTheme } from '../theme';
import { ScreenContainer, Text, Card, CategoryIcon, ProgressBar, EmptyState, IconButton } from '../components';
import { useStore } from '../store/useStore';
import { getCategoryById } from '../data/categories';
import { getCategoryBreakdown, getMonthTransactions } from '../utils/selectors';
import { formatCurrency } from '../utils/currency';
import { useAppNavigation } from '../navigation/hooks';

export function BudgetsScreen() {
  const { colors, space } = useTheme();
  const navigation = useAppNavigation();
  const budgets = useStore((s) => s.budgets);
  const categories = useStore((s) => s.categories);
  const transactions = useStore((s) => s.transactions);
  const currency = useStore((s) => s.currency);

  const now = useMemo(() => new Date(), []);
  const monthTx = useMemo(() => getMonthTransactions(transactions, now), [transactions, now]);
  const spendByCategory = useMemo(() => {
    const map = new Map<string, number>();
    getCategoryBreakdown(monthTx, 'expense').forEach((b) => map.set(b.categoryId, b.total));
    return map;
  }, [monthTx]);

  const totalLimit = budgets.reduce((sum, b) => sum + b.limit, 0);
  const totalSpent = budgets.reduce((sum, b) => sum + (spendByCategory.get(b.categoryId) ?? 0), 0);

  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={{ padding: space.lg, paddingBottom: space.xxxl }} showsVerticalScrollIndicator={false}>
        <View style={styles.headerRow}>
          <Text variant="h2">Budgets</Text>
          <IconButton name="add" onPress={() => navigation.navigate('BudgetForm', {})} />
        </View>

        {budgets.length > 0 && (
          <Card style={{ marginTop: space.lg }}>
            <View style={styles.summaryRow}>
              <Text variant="bodyMedium" weight="semiBold">
                Total budget
              </Text>
              <Text variant="bodyMedium" weight="bold" color={colors.textSecondary}>
                {formatCurrency(totalSpent, currency)} / {formatCurrency(totalLimit, currency)}
              </Text>
            </View>
            <View style={{ marginTop: space.sm }}>
              <ProgressBar progress={totalLimit > 0 ? totalSpent / totalLimit : 0} height={10} />
            </View>
          </Card>
        )}

        <View style={{ marginTop: space.lg }}>
          {budgets.length === 0 ? (
            <Card>
              <EmptyState icon="wallet-outline" title="No budgets yet" subtitle="Tap + to set a monthly limit for a category" />
            </Card>
          ) : (
            budgets.map((budget) => {
              const category = getCategoryById(categories, budget.categoryId);
              const spent = spendByCategory.get(budget.categoryId) ?? 0;
              const progress = budget.limit > 0 ? spent / budget.limit : 0;
              const remaining = budget.limit - spent;
              const barColor = progress >= 1 ? colors.danger : progress >= 0.75 ? colors.warning : colors.primary;

              return (
                <Pressable
                  key={budget.id}
                  onPress={() => navigation.navigate('BudgetForm', { budgetId: budget.id })}
                >
                  <Card style={{ marginBottom: space.sm }}>
                    <View style={styles.budgetHeader}>
                      <CategoryIcon category={category} size={40} />
                      <View style={{ flex: 1, marginLeft: space.sm }}>
                        <Text variant="bodyMedium" weight="semiBold">
                          {category.name}
                        </Text>
                        <Text variant="small" color={colors.textTertiary}>
                          {remaining >= 0
                            ? `${formatCurrency(remaining, currency)} left`
                            : `${formatCurrency(Math.abs(remaining), currency)} over budget`}
                        </Text>
                      </View>
                      <Text variant="caption" weight="bold" color={colors.textSecondary}>
                        {formatCurrency(spent, currency)} / {formatCurrency(budget.limit, currency)}
                      </Text>
                    </View>
                    <View style={{ marginTop: space.sm }}>
                      <ProgressBar progress={progress} color={barColor} />
                    </View>
                  </Card>
                </Pressable>
              );
            })
          )}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  budgetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
