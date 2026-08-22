import React from 'react';
import { TextStyle } from 'react-native';
import { useTheme } from '../theme';
import { Text } from './Text';
import { formatCurrency } from '../utils/currency';
import { CurrencyCode, TransactionType } from '../types';
import { TypeScaleKey } from '../theme/typography';

type Props = {
  amount: number;
  type: TransactionType;
  currency: CurrencyCode;
  variant?: TypeScaleKey;
  showSign?: boolean;
  style?: TextStyle;
};

export function AmountText({ amount, type, currency, variant = 'bodyLarge', showSign = true, style }: Props) {
  const { colors } = useTheme();
  const color = type === 'income' ? colors.success : colors.textPrimary;
  const sign = showSign ? (type === 'income' ? '+' : '-') : '';
  return (
    <Text variant={variant} weight="bold" color={color} style={style}>
      {sign}
      {formatCurrency(amount, currency)}
    </Text>
  );
}
