import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme';
import { Text } from './Text';

type Props = {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle?: string;
};

export function EmptyState({ icon, title, subtitle }: Props) {
  const { colors, space, radius } = useTheme();
  return (
    <View style={[styles.container, { paddingVertical: space.xxl }]}>
      <View
        style={[
          styles.iconWrap,
          { backgroundColor: colors.surfaceAlt, borderRadius: radius.pill, marginBottom: space.md },
        ]}
      >
        <Ionicons name={icon} size={28} color={colors.textTertiary} />
      </View>
      <Text variant="bodyLarge" weight="bold" style={styles.centerText}>
        {title}
      </Text>
      {subtitle ? (
        <Text variant="body" color={colors.textSecondary} style={[styles.centerText, { marginTop: 4 }]}>
          {subtitle}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrap: {
    width: 64,
    height: 64,
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerText: {
    textAlign: 'center',
  },
});
