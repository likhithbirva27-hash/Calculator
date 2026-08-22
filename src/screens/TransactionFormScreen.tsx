import React, { useMemo, useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme';
import { ScreenContainer, Text, IconButton, SegmentedControl, CategoryGrid, NumericKeypad } from '../components';
import { useStore } from '../store/useStore';
import { RootStackParamList } from '../navigation/types';
import { TransactionType } from '../types';
import { getCurrencySymbol } from '../utils/currency';
import { shortDate } from '../utils/date';

type Props = NativeStackScreenProps<RootStackParamList, 'TransactionForm'>;

export function TransactionFormScreen({ route, navigation }: Props) {
  const { colors, space } = useTheme();
  const transactionId = route.params?.transactionId;
  const isEditing = !!transactionId;

  const transactions = useStore((s) => s.transactions);
  const categories = useStore((s) => s.categories);
  const currency = useStore((s) => s.currency);
  const addTransaction = useStore((s) => s.addTransaction);
  const updateTransaction = useStore((s) => s.updateTransaction);
  const deleteTransaction = useStore((s) => s.deleteTransaction);

  const existing = useMemo(
    () => transactions.find((t) => t.id === transactionId),
    [transactions, transactionId]
  );

  const [type, setType] = useState<TransactionType>(existing?.type ?? route.params?.initialType ?? 'expense');
  const [amountStr, setAmountStr] = useState(existing ? String(existing.amount) : '');
  const [categoryId, setCategoryId] = useState<string | undefined>(existing?.categoryId);
  const [note, setNote] = useState(existing?.note ?? '');
  const [date, setDate] = useState(existing ? new Date(existing.date) : new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);

  const availableCategories = useMemo(
    () => categories.filter((c) => c.type === type || c.type === 'both'),
    [categories, type]
  );

  const amount = parseFloat(amountStr || '0');
  const canSave = amount > 0 && !!categoryId;

  function handleKeyPress(key: string) {
    if (key === '.' && amountStr.includes('.')) return;
    if (amountStr.includes('.')) {
      const decimals = amountStr.split('.')[1] ?? '';
      if (decimals.length >= 2) return;
    }
    if (amountStr === '0' && key !== '.') {
      setAmountStr(key);
      return;
    }
    setAmountStr((prev) => prev + key);
  }

  function handleBackspace() {
    setAmountStr((prev) => prev.slice(0, -1));
  }

  function handleSave() {
    if (!canSave || !categoryId) return;
    const payload = { amount, type, categoryId, note: note.trim(), date: date.toISOString() };
    if (isEditing && transactionId) {
      updateTransaction(transactionId, payload);
    } else {
      addTransaction(payload);
    }
    navigation.goBack();
  }

  function handleDelete() {
    if (!transactionId) return;
    Alert.alert('Delete transaction', 'This action cannot be undone.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          deleteTransaction(transactionId);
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
          <Text variant="h3">{isEditing ? 'Edit' : 'Add'} Transaction</Text>
          {isEditing ? (
            <IconButton name="trash-outline" onPress={handleDelete} color={colors.danger} />
          ) : (
            <View style={{ width: 44 }} />
          )}
        </View>

        <ScrollView contentContainerStyle={{ paddingHorizontal: space.lg, paddingBottom: space.xl }} showsVerticalScrollIndicator={false}>
          <View style={{ marginTop: space.md }}>
            <SegmentedControl
              segments={[
                { key: 'expense', label: 'Expense', color: colors.danger },
                { key: 'income', label: 'Income', color: colors.success },
              ]}
              selectedKey={type}
              onChange={(key) => {
                setType(key as TransactionType);
                setCategoryId(undefined);
              }}
            />
          </View>

          <View style={[styles.amountRow, { marginTop: space.xl }]}>
            <Text variant="h1" color={colors.textTertiary}>
              {getCurrencySymbol(currency)}
            </Text>
            <Text variant="display" style={{ marginLeft: 4 }}>
              {amountStr || '0'}
            </Text>
          </View>

          <Pressable
            onPress={() => setShowDatePicker(true)}
            style={[styles.dateRow, { backgroundColor: colors.surfaceAlt, borderRadius: 12, marginTop: space.lg }]}
          >
            <Ionicons name="calendar-outline" size={18} color={colors.textSecondary} />
            <Text variant="bodyMedium" weight="medium" style={{ marginLeft: 8 }}>
              {shortDate(date.toISOString())}
            </Text>
          </Pressable>
          {showDatePicker && (
            <DateTimePicker
              value={date}
              mode="date"
              display={Platform.OS === 'ios' ? 'inline' : 'default'}
              maximumDate={new Date()}
              onChange={(_, selected) => {
                setShowDatePicker(Platform.OS === 'ios');
                if (selected) setDate(selected);
              }}
            />
          )}

          <TextInput
            value={note}
            onChangeText={setNote}
            placeholder="Add a note"
            placeholderTextColor={colors.textTertiary}
            style={[
              styles.noteInput,
              { backgroundColor: colors.surfaceAlt, borderRadius: 12, color: colors.textPrimary, marginTop: space.sm },
            ]}
          />

          <Text variant="caption" weight="bold" color={colors.textTertiary} style={{ marginTop: space.lg, marginBottom: space.sm }}>
            CATEGORY
          </Text>
          <CategoryGrid categories={availableCategories} selectedId={categoryId} onSelect={(c) => setCategoryId(c.id)} />
        </ScrollView>

        <View style={{ paddingHorizontal: space.lg }}>
          <NumericKeypad onKeyPress={handleKeyPress} onBackspace={handleBackspace} />
          <Pressable
            disabled={!canSave}
            onPress={handleSave}
            style={[
              styles.saveButton,
              { backgroundColor: canSave ? colors.primary : colors.surfaceAlt, marginBottom: space.sm },
            ]}
          >
            <Text variant="bodyLarge" weight="bold" color={canSave ? colors.onPrimary : colors.textTertiary}>
              {isEditing ? 'Save Changes' : 'Add Transaction'}
            </Text>
          </Pressable>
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
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
  },
  noteInput: {
    height: 46,
    paddingHorizontal: 14,
    fontSize: 15,
  },
  saveButton: {
    height: 54,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
});
