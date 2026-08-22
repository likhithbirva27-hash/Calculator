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
    background: '#F7F8FC',
    backgroundAlt: '#EFF1F8',
    surface: '#FFFFFF',
    surfaceAlt: '#F2F3F9',
    border: '#E7E8F2',
    borderStrong: '#D6D8E8',
    textPrimary: '#12131C',
    textSecondary: '#6C7086',
    textTertiary: '#9CA0B5',
    inverseText: '#FFFFFF',
    primary: '#5B5FEF',
    primarySoft: '#EEF0FE',
    onPrimary: '#FFFFFF',
    success: '#17A672',
    successSoft: '#E6F7F0',
    danger: '#F0473E',
    dangerSoft: '#FDEBEA',
    warning: '#F5A623',
    warningSoft: '#FEF3E2',
    shadow: 'rgba(23, 24, 45, 0.08)',
    overlay: 'rgba(15, 16, 32, 0.45)',
  },
  dark: {
    background: '#0A0B12',
    backgroundAlt: '#111320',
    surface: '#161826',
    surfaceAlt: '#1E2133',
    border: '#272A3D',
    borderStrong: '#343751',
    textPrimary: '#F5F6FB',
    textSecondary: '#9DA1B8',
    textTertiary: '#6C7089',
    inverseText: '#12131C',
    primary: '#8083F5',
    primarySoft: '#22254A',
    onPrimary: '#0B0C1A',
    success: '#3ED9A0',
    successSoft: '#122A24',
    danger: '#FF6B62',
    dangerSoft: '#331A1E',
    warning: '#FFC24B',
    warningSoft: '#332614',
    shadow: 'rgba(0, 0, 0, 0.45)',
    overlay: 'rgba(0, 0, 0, 0.6)',
  },
};

export const categoryPalette = {
  food: '#F5A623',
  transport: '#3B82F6',
  shopping: '#EC4899',
  entertainment: '#8B5CF6',
  health: '#17A672',
  bills: '#F0473E',
  groceries: '#22C55E',
  housing: '#5B5FEF',
  education: '#06B6D4',
  travel: '#F97316',
  personal: '#D946EF',
  gifts: '#F43F5E',
  income: '#17A672',
  investments: '#0EA5E9',
  other: '#6C7086',
} as const;
