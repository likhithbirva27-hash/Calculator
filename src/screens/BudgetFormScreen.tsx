import React, { useMemo, useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useTheme } from '../theme';
import { ScreenContainer, Text, IconButton, PrimaryButton, CategoryGrid } from '../components';
import { useStore } from '../store/useStore';
import { RootStackParamList } from '../navigation/types';
import { getCurrencySymbol } from '../utils/currency';

type Props = NativeStackScreenProps<RootStackParamList, 'BudgetForm'>;

export function BudgetFormScreen({ route, navigation }: Props) {
  const { colors, space } = useTheme();
  const budgetId = route.params?.budgetId;
  const isEditing = !!budgetId;

  const budgets = useStore((s) => s.budgets);
  const categories = useStore((s) => s.categories);
  const currency = useStore((s) => s.currency);
  const upsertBudget = useStore((s) => s.upsertBudget);
  const deleteBudget = useStore((s) => s.deleteBudget);

  const existing = useMemo(() => budgets.find((b) => b.id === budgetId), [budgets, budgetId]);

  const [categoryId, setCategoryId] = useState<string | undefined>(existing?.categoryId ?? route.params?.categoryId);
  const [limitStr, setLimitStr] = useState(existing ? String(existing.limit) : '');

  const budgetedCategoryIds = new Set(budgets.filter((b) => b.id !== budgetId).map((b) => b.categoryId));
  const availableCategories = categories.filter(
    (c) => (c.type === 'expense' || c.type === 'both') && !budgetedCategoryIds.has(c.id)
  );

  const limit = parseFloat(limitStr || '0');
  const canSave = limit > 0 && !!categoryId;

  function handleSave() {
    if (!canSave || !categoryId) return;
    upsertBudget({ id: budgetId, categoryId, limit, period: 'monthly' });
    navigation.goBack();
  }

  function handleDelete() {
    if (!budgetId) return;
    Alert.alert('Delete budget', 'This will remove the monthly limit for this category.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          deleteBudget(budgetId);
          navigation.goBack();
        },
      },
    ]);
  }

  return (
    <ScreenContainer edges={['top', 'left', 'right', 'bottom']}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <View style={[styles.header, { paddingHorizontal: space.lg }]}>
          <IconButton name="close" onPress={() => navigation.goBack()} />
          <Text variant="h3">{isEditing ? 'Edit' : 'New'} Budget</Text>
          {isEditing ? (
            <IconButton name="trash-outline" onPress={handleDelete} color={colors.danger} />
          ) : (
            <View style={{ width: 44 }} />
          )}
        </View>

        <ScrollView contentContainerStyle={{ paddingHorizontal: space.lg, paddingBottom: space.xl }}>
          <Text variant="caption" weight="bold" color={colors.textTertiary} style={{ marginTop: space.md }}>
            MONTHLY LIMIT
          </Text>
          <View style={[styles.amountRow, { backgroundColor: colors.surfaceAlt, borderRadius: 14, marginTop: space.sm }]}>
            <Text variant="h2" color={colors.textTertiary}>
              {getCurrencySymbol(currency)}
            </Text>
            <TextInput
              value={limitStr}
              onChangeText={(text) => setLimitStr(text.replace(/[^0-9.]/g, ''))}
              keyboardType="decimal-pad"
              placeholder="0"
              placeholderTextColor={colors.textTertiary}
              style={[styles.amountInput, { color: colors.textPrimary }]}
              editable={!isEditing || true}
            />
          </View>

          <Text variant="caption" weight="bold" color={colors.textTertiary} style={{ marginTop: space.lg, marginBottom: space.sm }}>
            CATEGORY
          </Text>
          {isEditing ? (
            <Text variant="bodyMedium" color={colors.textSecondary}>
              {categories.find((c) => c.id === categoryId)?.name}
            </Text>
          ) : (
            <CategoryGrid categories={availableCategories} selectedId={categoryId} onSelect={(c) => setCategoryId(c.id)} />
          )}
        </ScrollView>

        <View style={{ padding: space.lg }}>
          <PrimaryButton label={isEditing ? 'Save Changes' : 'Create Budget'} onPress={handleSave} disabled={!canSave} />
        </View>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  amountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    height: 56,
  },
  amountInput: {
    flex: 1,
    fontSize: 28,
    marginLeft: 8,
    fontFamily: 'Unbounded_800ExtraBold',
  },
});
