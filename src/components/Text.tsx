import React from 'react';
import { Text as RNText, TextProps, TextStyle } from 'react-native';
import { useTheme } from '../theme';
import { TypeScaleKey } from '../theme/typography';

type Props = TextProps & {
  variant?: TypeScaleKey;
  color?: string;
  weight?: 'regular' | 'medium' | 'semiBold' | 'bold' | 'extraBold';
  style?: TextStyle | TextStyle[];
};

export function Text({ variant = 'body', color, weight, style, children, ...rest }: Props) {
  const { type, font, colors } = useTheme();
  const base = type[variant];
  return (
    <RNText
      style={[
        {
          fontFamily: weight ? font[weight] : base.fontFamily,
          fontSize: base.fontSize,
          lineHeight: base.lineHeight,
          letterSpacing: base.letterSpacing,
        },
        { color: color ?? colors.textPrimary },
        style,
      ]}
      {...rest}
    >
      {children}
    </RNText>
  );
}
