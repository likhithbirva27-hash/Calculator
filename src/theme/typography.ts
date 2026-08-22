export const fontFamily = {
  regular: 'Manrope_400Regular',
  medium: 'Manrope_500Medium',
  semiBold: 'Manrope_600SemiBold',
  bold: 'Manrope_700Bold',
  extraBold: 'Manrope_800ExtraBold',
};

export const typeScale = {
  display: { fontSize: 36, lineHeight: 42, fontFamily: fontFamily.extraBold },
  h1: { fontSize: 28, lineHeight: 34, fontFamily: fontFamily.bold },
  h2: { fontSize: 22, lineHeight: 28, fontFamily: fontFamily.bold },
  h3: { fontSize: 18, lineHeight: 24, fontFamily: fontFamily.semiBold },
  bodyLarge: { fontSize: 16, lineHeight: 22, fontFamily: fontFamily.medium },
  body: { fontSize: 15, lineHeight: 21, fontFamily: fontFamily.regular },
  bodyMedium: { fontSize: 15, lineHeight: 21, fontFamily: fontFamily.medium },
  caption: { fontSize: 13, lineHeight: 18, fontFamily: fontFamily.medium },
  small: { fontSize: 12, lineHeight: 16, fontFamily: fontFamily.medium },
  tiny: { fontSize: 11, lineHeight: 14, fontFamily: fontFamily.semiBold },
} as const;

export type TypeScaleKey = keyof typeof typeScale;
