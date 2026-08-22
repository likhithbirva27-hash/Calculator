import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useTheme } from '../theme';
import { Text } from './Text';

type Props = {
  onKeyPress: (key: string) => void;
  onBackspace: () => void;
};

const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', 'backspace'];

export function NumericKeypad({ onKeyPress, onBackspace }: Props) {
  const { colors, radius } = useTheme();

  return (
    <View style={styles.grid}>
      {keys.map((key) => (
        <Pressable
          key={key}
          onPress={() => {
            Haptics.selectionAsync().catch(() => {});
            if (key === 'backspace') onBackspace();
            else onKeyPress(key);
          }}
          style={({ pressed }) => [
            styles.key,
            { borderRadius: radius.md, backgroundColor: pressed ? colors.surfaceAlt : 'transparent' },
          ]}
        >
          {key === 'backspace' ? (
            <Ionicons name="backspace-outline" size={22} color={colors.textPrimary} />
          ) : (
            <Text variant="h2" weight="semiBold">
              {key}
            </Text>
          )}
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  key: {
    width: '33.33%',
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
