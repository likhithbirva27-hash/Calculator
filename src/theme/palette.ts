export type ThemeColors = {
  background: string;
  backgroundAlt: string;
  surface: string;
  surfaceAlt: string;
  border: string;
  borderStrong: string;
  textPrimary: string;
  textSecondary: string;
  textTertiary: string;
  inverseText: string;
  primary: string;
  primarySoft: string;
  onPrimary: string;
  onPrimarySoft: string;
  onPrimaryFaint: string;
  success: string;
  successSoft: string;
  danger: string;
  dangerSoft: string;
  warning: string;
  warningSoft: string;
  shadow: string;
  overlay: string;
};

export const palette: { light: ThemeColors; dark: ThemeColors } = {
  light: {
    background: '#FBF7F9',
    backgroundAlt: '#F4EEF2',
    surface: '#FFFFFF',
    surfaceAlt: '#F6F0F4',
    border: '#EDE1E8',
    borderStrong: '#DCC9D5',
    textPrimary: '#170A12',
    textSecondary: '#6E6270',
    textTertiary: '#A398A5',
    inverseText: '#FFFFFF',
    primary: '#E31C6F',
    primarySoft: '#FCE3EF',
    onPrimary: '#FFFFFF',
    onPrimarySoft: 'rgba(255, 255, 255, 0.82)',
    onPrimaryFaint: 'rgba(255, 255, 255, 0.3)',
    success: '#0E9A64',
    successSoft: '#E1F6ED',
    danger: '#DD3B3B',
    dangerSoft: '#FBE9E9',
    warning: '#D89412',
    warningSoft: '#FBF0DA',
    shadow: 'rgba(30, 8, 20, 0.10)',
    overlay: 'rgba(20, 5, 12, 0.45)',
  },
  dark: {
    background: '#0A0A0F',
    backgroundAlt: '#0F0F17',
    surface: '#17171F',
    surfaceAlt: '#1E1E28',
    border: '#28282F',
    borderStrong: '#3A3A46',
    textPrimary: '#F6F5FA',
    textSecondary: '#9B9AAA',
    textTertiary: '#67667A',
    inverseText: '#0A0A0F',
    primary: '#FF2E7A',
    primarySoft: '#3A1229',
    onPrimary: '#0B0A10',
    onPrimarySoft: 'rgba(11, 10, 16, 0.68)',
    onPrimaryFaint: 'rgba(11, 10, 16, 0.3)',
    success: '#00E6A0',
    successSoft: '#0E2C24',
    danger: '#FF4D4D',
    dangerSoft: '#331515',
    warning: '#FFC542',
    warningSoft: '#332711',
    shadow: 'rgba(0, 0, 0, 0.55)',
    overlay: 'rgba(0, 0, 0, 0.7)',
  },
};

export const categoryPalette = {
  food: '#FFB020',
  transport: '#2F9BFF',
  shopping: '#B26BFF',
  entertainment: '#22D3EE',
  health: '#21D19F',
  bills: '#FF5C5C',
  groceries: '#7ED957',
  housing: '#5C7CFF',
  education: '#FFD166',
  travel: '#FF8C42',
  personal: '#FF6FB5',
  gifts: '#F4785B',
  income: '#00E6A0',
  investments: '#29B6F6',
  other: '#8B90A6',
} as const;
