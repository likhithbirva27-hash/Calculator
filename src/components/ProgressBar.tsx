import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '../theme';

type Props = {
  progress: number;
  color?: string;
  trackColor?: string;
  height?: number;
};

export function ProgressBar({ progress, color, trackColor, height = 8 }: Props) {
  const { colors, radius } = useTheme();
  const clamped = Math.max(0, Math.min(1, progress));
  const barColor = color ?? colors.primary;
  const isOver = progress > 1;

  return (
    <View
      style={[
        styles.track,
        { height, borderRadius: radius.pill, backgroundColor: trackColor ?? colors.surfaceAlt },
      ]}
    >
      <View
        style={{
          width: `${clamped * 100}%`,
          height,
          borderRadius: radius.pill,
          backgroundColor: isOver ? colors.danger : barColor,
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    width: '100%',
    overflow: 'hidden',
  },
});
