import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '../theme';
import { Text } from './Text';
import { CategoryIcon } from './CategoryIcon';
import { AmountText } from './AmountText';
import { Category, CurrencyCode, Transaction } from '../types';
import { format, parseISO } from 'date-fns';

type Props = {
  transaction: Transaction;
  category: Category;
  currency: CurrencyCode;
  onPress: () => void;
};

export function TransactionRow({ transaction, category, currency, onPress }: Props) {
  const { colors, space } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.row, { paddingVertical: space.sm, opacity: pressed ? 0.7 : 1 }]}
    >
      <CategoryIcon category={category} size={44} />
      <View style={[styles.middle, { marginLeft: space.sm }]}>
        <Text variant="bodyMedium" weight="semiBold" numberOfLines={1}>
          {transaction.note || category.name}
        </Text>
        <Text variant="small" color={colors.textTertiary}>
          {category.name} · {format(parseISO(transaction.date), 'h:mm a')}
        </Text>
      </View>
      <AmountText amount={transaction.amount} type={transaction.type} currency={currency} variant="bodyMedium" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  middle: {
    flex: 1,
  },
});
