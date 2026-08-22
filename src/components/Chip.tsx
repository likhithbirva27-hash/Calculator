import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { useTheme } from '../theme';
import { Text } from './Text';

type Props = {
  label: string;
  selected?: boolean;
  onPress: () => void;
  color?: string;
};

export function Chip({ label, selected, onPress, color }: Props) {
  const { colors, radius, space } = useTheme();
  const activeColor = color ?? colors.primary;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        {
          borderRadius: radius.pill,
          paddingHorizontal: space.md,
          paddingVertical: space.xs,
          backgroundColor: selected ? activeColor : colors.surfaceAlt,
          borderColor: selected ? activeColor : colors.border,
          opacity: pressed ? 0.8 : 1,
        },
      ]}
    >
      <Text variant="caption" weight="semiBold" color={selected ? colors.onPrimary : colors.textSecondary}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderWidth: StyleSheet.hairlineWidth,
  },
});
