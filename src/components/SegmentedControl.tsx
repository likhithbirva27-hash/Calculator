import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '../theme';
import { Text } from './Text';

type Segment = { key: string; label: string; color?: string };

type Props = {
  segments: Segment[];
  selectedKey: string;
  onChange: (key: string) => void;
};

export function SegmentedControl({ segments, selectedKey, onChange }: Props) {
  const { colors, radius, space } = useTheme();
  return (
    <View style={[styles.container, { backgroundColor: colors.surfaceAlt, borderRadius: radius.md, padding: 4 }]}>
      {segments.map((seg) => {
        const active = seg.key === selectedKey;
        return (
          <Pressable
            key={seg.key}
            onPress={() => onChange(seg.key)}
            style={[
              styles.segment,
              {
                borderRadius: radius.sm,
                paddingVertical: space.xs,
                backgroundColor: active ? (seg.color ?? colors.primary) : 'transparent',
              },
            ]}
          >
            <Text variant="bodyMedium" weight="bold" color={active ? colors.onPrimary : colors.textSecondary}>
              {seg.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
  },
  segment: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
