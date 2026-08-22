import React, { useMemo, useState } from 'react';
import { SectionList, StyleSheet, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme';
import { ScreenContainer, Text, Chip, TransactionRow, EmptyState } from '../components';
import { useStore } from '../store/useStore';
import { getCategoryById } from '../data/categories';
import { groupTransactionsByDate } from '../utils/selectors';
import { useAppNavigation } from '../navigation/hooks';
import { TransactionType } from '../types';

type TypeFilter = 'all' | TransactionType;

export function TransactionsScreen() {
  const { colors, space, radius } = useTheme();
  const navigation = useAppNavigation();
  const transactions = useStore((s) => s.transactions);
  const categories = useStore((s) => s.categories);
  const currency = useStore((s) => s.currency);

  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all');
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return transactions.filter((t) => {
      if (typeFilter !== 'all' && t.type !== typeFilter) return false;
      if (categoryFilter && t.categoryId !== categoryFilter) return false;
      if (query.trim()) {
        const category = getCategoryById(categories, t.categoryId);
        const haystack = `${t.note} ${category.name}`.toLowerCase();
        if (!haystack.includes(query.trim().toLowerCase())) return false;
      }
      return true;
    });
  }, [transactions, typeFilter, categoryFilter, query, categories]);

  const sections = useMemo(() => groupTransactionsByDate(filtered), [filtered]);

  return (
    <ScreenContainer>
      <View style={{ paddingHorizontal: space.lg, paddingTop: space.sm }}>
        <Text variant="h2">Transactions</Text>

        <View
          style={[
            styles.searchBar,
            { backgroundColor: colors.surfaceAlt, borderRadius: radius.md, marginTop: space.md },
          ]}
        >
          <Ionicons name="search" size={18} color={colors.textTertiary} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search transactions"
            placeholderTextColor={colors.textTertiary}
            style={[styles.searchInput, { color: colors.textPrimary }]}
          />
        </View>

        <View style={[styles.chipRow, { marginTop: space.md }]}>
          <Chip label="All" selected={typeFilter === 'all'} onPress={() => setTypeFilter('all')} />
          <View style={{ width: space.xs }} />
          <Chip label="Expense" selected={typeFilter === 'expense'} onPress={() => setTypeFilter('expense')} color={colors.danger} />
          <View style={{ width: space.xs }} />
          <Chip label="Income" selected={typeFilter === 'income'} onPress={() => setTypeFilter('income')} color={colors.success} />
        </View>
      </View>

      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: space.lg, paddingBottom: space.xxxl }}
        stickySectionHeadersEnabled={false}
        ListEmptyComponent={
          <EmptyState icon="receipt-outline" title="No transactions found" subtitle="Try adjusting your filters" />
        }
        renderSectionHeader={({ section }) => (
          <Text variant="caption" weight="bold" color={colors.textTertiary} style={{ marginTop: space.md, marginBottom: space.xs }}>
            {section.title.toUpperCase()}
          </Text>
        )}
        renderItem={({ item }) => (
          <TransactionRow
            transaction={item}
            category={getCategoryById(categories, item.categoryId)}
            currency={currency}
            onPress={() => navigation.navigate('TransactionForm', { transactionId: item.id })}
          />
        )}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    height: 44,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 15,
  },
  chipRow: {
    flexDirection: 'row',
  },
});
