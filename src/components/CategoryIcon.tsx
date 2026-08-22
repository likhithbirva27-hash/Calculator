import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Category } from '../types';

type Props = {
  category: Category;
  size?: number;
};

export function CategoryIcon({ category, size = 42 }: Props) {
  return (
    <View
      style={[
        styles.base,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: `${category.color}22`,
        },
      ]}
    >
      <Ionicons name={category.icon} size={size * 0.48} color={category.color} />
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
