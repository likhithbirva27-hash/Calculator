import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '../../theme';
import { Text } from '../Text';

export type BarDatum = {
  key: string;
  label: string;
  value: number;
  highlighted?: boolean;
};

type Props = {
  data: BarDatum[];
  height?: number;
  formatValue?: (value: number) => string;
};

export function BarChart({ data, height = 140, formatValue }: Props) {
  const { colors, radius, space } = useTheme();
  const max = Math.max(...data.map((d) => d.value), 1);

  return (
    <View style={styles.container}>
      {data.map((d) => {
        const barHeight = Math.max((d.value / max) * height, d.value > 0 ? 6 : 2);
        return (
          <View key={d.key} style={styles.column}>
            {d.highlighted && formatValue ? (
              <Text variant="tiny" color={colors.primary} style={{ marginBottom: 4 }}>
                {formatValue(d.value)}
              </Text>
            ) : null}
            <View style={{ height, justifyContent: 'flex-end' }}>
              <View
                style={{
                  width: 22,
                  height: barHeight,
                  borderRadius: radius.sm,
                  backgroundColor: d.highlighted ? colors.primary : colors.surfaceAlt,
                }}
              />
            </View>
            <Text
              variant="tiny"
              color={d.highlighted ? colors.textPrimary : colors.textTertiary}
              style={{ marginTop: space.xs }}
            >
              {d.label}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  column: {
    alignItems: 'center',
    flex: 1,
  },
});
