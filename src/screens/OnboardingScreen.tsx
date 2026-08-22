import React, { useRef, useState } from 'react';
import { Dimensions, NativeScrollEvent, NativeSyntheticEvent, ScrollView, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme';
import { ScreenContainer, Text, PrimaryButton, Chip, Glow } from '../components';
import { useStore } from '../store/useStore';
import { currencyOptions } from '../utils/currency';
import { CurrencyCode } from '../types';

const { width } = Dimensions.get('window');

const slides: { icon: keyof typeof Ionicons.glyphMap; word: string; subtitle: string }[] = [
  {
    icon: 'wallet-outline',
    word: 'CONTROL',
    subtitle: 'Log every expense the second it happens — no spreadsheets, no guesswork.',
  },
  {
    icon: 'pie-chart-outline',
    word: 'CLARITY',
    subtitle: 'Bold breakdowns by category show exactly where your money goes each month.',
  },
  {
    icon: 'trending-up-outline',
    word: 'MOMENTUM',
    subtitle: 'Set monthly limits per category and watch your progress build.',
  },
];

export function OnboardingScreen() {
  const { colors, space, radius, isDark } = useTheme();
  const completeOnboarding = useStore((s) => s.completeOnboarding);
  const [index, setIndex] = useState(0);
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const scrollRef = useRef<ScrollView>(null);

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const page = Math.round(e.nativeEvent.contentOffset.x / width);
    setIndex(page);
  };

  return (
    <ScreenContainer>
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}
        style={{ flexGrow: 0 }}
      >
        {slides.map((slide, i) => (
          <View key={i} style={[styles.slide, { width }]}>
            <View style={{ position: 'relative' }}>
              <Glow
                color={colors.primary}
                size={200}
                opacity={isDark ? 0.6 : 0.32}
                style={{ top: -40, left: -40 }}
              />
              <View
                style={[
                  styles.iconWrap,
                  { backgroundColor: colors.primarySoft, borderRadius: radius.xl, marginBottom: space.xl },
                ]}
              >
                <Ionicons name={slide.icon} size={56} color={colors.primary} />
              </View>
            </View>
            <Text variant="h1" style={styles.centerText}>
              <Text variant="h1" color={colors.primary}>
                +
              </Text>
              {slide.word}
            </Text>
            <Text variant="bodyLarge" color={colors.textSecondary} style={[styles.centerText, { marginTop: space.sm }]}>
              {slide.subtitle}
            </Text>
          </View>
        ))}
      </ScrollView>

      <View style={[styles.dots, { marginTop: space.lg }]}>
        {slides.map((_, i) => (
          <View
            key={i}
            style={[
              styles.dot,
              {
                backgroundColor: i === index ? colors.primary : colors.border,
                width: i === index ? 20 : 6,
              },
            ]}
          />
        ))}
      </View>

      <View style={{ paddingHorizontal: space.lg, marginTop: space.xl }}>
        <Text variant="caption" weight="bold" color={colors.textTertiary} style={{ marginBottom: space.sm }}>
          CHOOSE YOUR CURRENCY
        </Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.currencyRow}>
            {currencyOptions.map((opt) => (
              <View key={opt.code} style={{ marginRight: space.xs }}>
                <Chip label={`${opt.symbol} ${opt.code}`} selected={currency === opt.code} onPress={() => setCurrency(opt.code)} />
              </View>
            ))}
          </View>
        </ScrollView>
      </View>

      <View style={{ padding: space.lg, marginTop: 'auto' }}>
        <PrimaryButton label="Get Started" onPress={() => completeOnboarding(currency)} />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  slide: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    paddingTop: 40,
  },
  iconWrap: {
    width: 120,
    height: 120,
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerText: {
    textAlign: 'center',
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    height: 6,
    borderRadius: 3,
  },
  currencyRow: {
    flexDirection: 'row',
  },
});
