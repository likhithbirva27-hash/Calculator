import React from 'react';
import { View } from 'react-native';
import Svg, { Circle, G } from 'react-native-svg';
import { useTheme } from '../../theme';
import { Text } from '../Text';

export type DonutSlice = {
  key: string;
  value: number;
  color: string;
};

type Props = {
  data: DonutSlice[];
  size?: number;
  strokeWidth?: number;
  centerLabel?: string;
  centerSubLabel?: string;
};

export function DonutChart({ data, size = 168, strokeWidth = 22, centerLabel, centerSubLabel }: Props) {
  const { colors } = useTheme();
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const total = data.reduce((sum, d) => sum + d.value, 0);

  let cumulative = 0;

  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size}>
        <G rotation={-90} originX={size / 2} originY={size / 2}>
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={colors.surfaceAlt}
            strokeWidth={strokeWidth}
            fill="none"
          />
          {total > 0 &&
            data.map((slice) => {
              if (slice.value <= 0) return null;
              const fraction = slice.value / total;
              const dash = fraction * circumference;
              const gap = circumference - dash;
              const offset = -cumulative * circumference;
              cumulative += fraction;
              return (
                <Circle
                  key={slice.key}
                  cx={size / 2}
                  cy={size / 2}
                  r={radius}
                  stroke={slice.color}
                  strokeWidth={strokeWidth}
                  strokeDasharray={`${dash} ${gap}`}
                  strokeDashoffset={offset}
                  strokeLinecap="butt"
                  fill="none"
                />
              );
            })}
        </G>
      </Svg>
      {(centerLabel || centerSubLabel) && (
        <View style={{ position: 'absolute', alignItems: 'center' }}>
          {centerLabel ? (
            <Text variant="h3" weight="extraBold">
              {centerLabel}
            </Text>
          ) : null}
          {centerSubLabel ? (
            <Text variant="small" color={colors.textTertiary}>
              {centerSubLabel}
            </Text>
          ) : null}
        </View>
      )}
    </View>
  );
}
