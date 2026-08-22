import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme';
import { Text } from './Text';
import { Category } from '../types';

type Props = {
  categories: Category[];
  selectedId?: string;
  onSelect: (category: Category) => void;
};

export function CategoryGrid({ categories, selectedId, onSelect }: Props) {
  const { colors, radius, space } = useTheme();

  return (
    <View style={styles.grid}>
      {categories.map((cat) => {
        const selected = cat.id === selectedId;
        return (
          <Pressable
            key={cat.id}
            onPress={() => onSelect(cat)}
            style={[styles.item, { marginBottom: space.md }]}
          >
            <View
              style={[
                styles.iconWrap,
                {
                  backgroundColor: selected ? cat.color : `${cat.color}1F`,
                  borderRadius: radius.lg,
                  borderWidth: selected ? 2 : 0,
                  borderColor: cat.color,
                },
              ]}
            >
              <Ionicons name={cat.icon} size={22} color={selected ? colors.onPrimary : cat.color} />
            </View>
            <Text
              variant="tiny"
              weight={selected ? 'bold' : 'medium'}
              color={selected ? colors.textPrimary : colors.textSecondary}
              numberOfLines={2}
              style={styles.label}
            >
              {cat.name}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  item: {
    width: '25%',
    alignItems: 'center',
  },
  iconWrap: {
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    marginTop: 6,
    textAlign: 'center',
  },
});
