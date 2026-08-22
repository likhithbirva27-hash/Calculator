import React, { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Constants from 'expo-constants';
import { useTheme } from '../theme';
import { ScreenContainer, Text, Card, Chip, SegmentedControl } from '../components';
import { useStore } from '../store/useStore';
import { currencyOptions } from '../utils/currency';
import { ThemeMode } from '../types';

function SettingsRow({
  icon,
  label,
  value,
  onPress,
  danger,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value?: string;
  onPress?: () => void;
  danger?: boolean;
}) {
  const { colors, space, radius } = useTheme();
  return (
    <Pressable onPress={onPress} style={[styles.row, { paddingVertical: space.sm }]}>
      <View
        style={[
          styles.rowIcon,
          { backgroundColor: danger ? colors.dangerSoft : colors.surfaceAlt, borderRadius: radius.sm },
        ]}
      >
        <Ionicons name={icon} size={18} color={danger ? colors.danger : colors.textSecondary} />
      </View>
      <Text variant="bodyMedium" weight="medium" color={danger ? colors.danger : colors.textPrimary} style={{ flex: 1, marginLeft: space.sm }}>
        {label}
      </Text>
      {value ? (
        <Text variant="bodyMedium" color={colors.textTertiary} style={{ marginRight: 6 }}>
          {value}
        </Text>
      ) : null}
      {onPress ? <Ionicons name="chevron-forward" size={18} color={colors.textTertiary} /> : null}
    </Pressable>
  );
}

export function SettingsScreen() {
  const { colors, space } = useTheme();
  const currency = useStore((s) => s.currency);
  const setCurrency = useStore((s) => s.setCurrency);
  const themeMode = useStore((s) => s.themeMode);
  const setThemeMode = useStore((s) => s.setThemeMode);
  const resetAllData = useStore((s) => s.resetAllData);

  const [showCurrencyPicker, setShowCurrencyPicker] = useState(false);

  function handleReset() {
    Alert.alert(
      'Reset all data',
      'This will permanently delete all your transactions, budgets, and preferences.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Reset', style: 'destructive', onPress: resetAllData },
      ]
    );
  }

  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={{ padding: space.lg, paddingBottom: space.xxxl }} showsVerticalScrollIndicator={false}>
        <Text variant="h2">Settings</Text>

        <Text variant="caption" weight="bold" color={colors.textTertiary} style={{ marginTop: space.xl, marginBottom: space.sm }}>
          PREFERENCES
        </Text>
        <Card>
          <SettingsRow
            icon="cash-outline"
            label="Currency"
            value={currency}
            onPress={() => setShowCurrencyPicker((v) => !v)}
          />
          {showCurrencyPicker && (
            <View style={[styles.currencyWrap, { marginTop: space.xs, marginBottom: space.xs }]}>
              {currencyOptions.map((opt) => (
                <View key={opt.code} style={{ marginRight: space.xs, marginBottom: space.xs }}>
                  <Chip
                    label={`${opt.symbol} ${opt.code}`}
                    selected={currency === opt.code}
                    onPress={() => {
                      setCurrency(opt.code);
                      setShowCurrencyPicker(false);
                    }}
                  />
                </View>
              ))}
            </View>
          )}
          <View style={[styles.separator, { backgroundColor: colors.border }]} />
          <View style={{ paddingVertical: space.sm }}>
            <Text variant="bodyMedium" weight="medium" style={{ marginBottom: space.sm }}>
              Appearance
            </Text>
            <SegmentedControl
              segments={[
                { key: 'system', label: 'System' },
                { key: 'light', label: 'Light' },
                { key: 'dark', label: 'Dark' },
              ]}
              selectedKey={themeMode}
              onChange={(key) => setThemeMode(key as ThemeMode)}
            />
          </View>
        </Card>

        <Text variant="caption" weight="bold" color={colors.textTertiary} style={{ marginTop: space.xl, marginBottom: space.sm }}>
          DATA
        </Text>
        <Card>
          <SettingsRow icon="trash-outline" label="Reset all data" onPress={handleReset} danger />
        </Card>

        <Text variant="caption" weight="bold" color={colors.textTertiary} style={{ marginTop: space.xl, marginBottom: space.sm }}>
          ABOUT
        </Text>
        <Card>
          <SettingsRow icon="information-circle-outline" label="Version" value={Constants.expoConfig?.version ?? '1.0.0'} />
        </Card>

        <Text variant="small" color={colors.textTertiary} style={{ textAlign: 'center', marginTop: space.xl }}>
          Expense Tracker · Built for a clearer financial life
        </Text>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowIcon: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  currencyWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingLeft: 42,
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    marginVertical: 4,
  },
});
