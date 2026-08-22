import React from 'react';
import { StyleSheet, View, ViewProps, ViewStyle } from 'react-native';
import { useTheme } from '../theme';

type Props = ViewProps & {
  style?: ViewStyle | ViewStyle[];
  elevated?: boolean;
};

export function Card({ style, elevated = true, children, ...rest }: Props) {
  const { colors, radius, space } = useTheme();
  return (
    <View
      style={[
        styles.base,
        {
          backgroundColor: colors.surface,
          borderRadius: radius.lg,
          padding: space.md,
          borderColor: colors.border,
        },
        elevated && { shadowColor: colors.shadow },
        style,
      ]}
      {...rest}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderWidth: StyleSheet.hairlineWidth,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 1,
    shadowRadius: 16,
    elevation: 2,
  },
});
