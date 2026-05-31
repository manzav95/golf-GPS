export * from './colors';
export * from './typography';
export * from './spacing';

import { lightColors, darkColors, ColorTheme } from './colors';
import { spacing, borderRadius, shadow } from './spacing';
import { fontSize, fontWeight, lineHeight, letterSpacing, textVariants } from './typography';

export type Theme = {
  colors: ColorTheme;
  spacing: typeof spacing;
  borderRadius: typeof borderRadius;
  shadow: typeof shadow;
  fontSize: typeof fontSize;
  fontWeight: typeof fontWeight;
  lineHeight: typeof lineHeight;
  letterSpacing: typeof letterSpacing;
  textVariants: typeof textVariants;
  isDark: boolean;
};

export const createTheme = (isDark: boolean): Theme => ({
  colors: isDark ? darkColors : lightColors,
  spacing,
  borderRadius,
  shadow,
  fontSize,
  fontWeight,
  lineHeight,
  letterSpacing,
  textVariants,
  isDark,
});

export const lightTheme = createTheme(false);
export const darkTheme = createTheme(true);
