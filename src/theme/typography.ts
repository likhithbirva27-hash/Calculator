export const fontFamily = {
  regular: 'Manrope_400Regular',
  medium: 'Manrope_500Medium',
  semiBold: 'Manrope_600SemiBold',
  bold: 'Manrope_700Bold',
  extraBold: 'Manrope_800ExtraBold',
  display: 'Unbounded_700Bold',
  displayExtraBold: 'Unbounded_800ExtraBold',
  displayBlack: 'Unbounded_900Black',
};

type TypeStyle = {
  fontSize: number;
  lineHeight: number;
  fontFamily: string;
  letterSpacing?: number;
};

export const typeScale: Record<string, TypeStyle> = {
  display: { fontSize: 36, lineHeight: 40, fontFamily: fontFamily.displayExtraBold, letterSpacing: -0.6 },
  h1: { fontSize: 27, lineHeight: 33, fontFamily: fontFamily.displayExtraBold, letterSpacing: -0.4 },
  h2: { fontSize: 20, lineHeight: 26, fontFamily: fontFamily.display, letterSpacing: -0.2 },
  h3: { fontSize: 18, lineHeight: 24, fontFamily: fontFamily.semiBold },
  bodyLarge: { fontSize: 16, lineHeight: 22, fontFamily: fontFamily.medium },
  body: { fontSize: 15, lineHeight: 21, fontFamily: fontFamily.regular },
  bodyMedium: { fontSize: 15, lineHeight: 21, fontFamily: fontFamily.medium },
  caption: { fontSize: 13, lineHeight: 18, fontFamily: fontFamily.medium },
  small: { fontSize: 12, lineHeight: 16, fontFamily: fontFamily.medium },
  tiny: { fontSize: 11, lineHeight: 14, fontFamily: fontFamily.semiBold },
};

export type TypeScaleKey = keyof typeof typeScale;
