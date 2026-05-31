import { Platform } from 'react-native';

export const fontFamily = Platform.select({
  ios: {
    regular: 'System',
    medium: 'System',
    semibold: 'System',
    bold: 'System',
    extrabold: 'System',
  },
  android: {
    regular: 'Roboto',
    medium: 'Roboto',
    semibold: 'Roboto',
    bold: 'Roboto',
    extrabold: 'Roboto',
  },
  default: {
    regular: 'System',
    medium: 'System',
    semibold: 'System',
    bold: 'System',
    extrabold: 'System',
  },
})!;

export const fontSize = {
  xs: 11,
  sm: 13,
  base: 15,
  md: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  '3xl': 28,
  '4xl': 32,
  '5xl': 40,
  '6xl': 48,
} as const;

export const fontWeight = {
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
  extrabold: '800' as const,
};

export const lineHeight = {
  tight: 1.2,
  snug: 1.35,
  normal: 1.5,
  relaxed: 1.625,
} as const;

export const letterSpacing = {
  tighter: -0.5,
  tight: -0.25,
  normal: 0,
  wide: 0.5,
  wider: 1,
  widest: 2,
} as const;

export type TextVariant =
  | 'displayXL'
  | 'displayL'
  | 'displayM'
  | 'headingL'
  | 'headingM'
  | 'headingS'
  | 'bodyL'
  | 'bodyM'
  | 'bodyS'
  | 'captionL'
  | 'captionM'
  | 'label'
  | 'numericL'
  | 'numericM'
  | 'numericS';

export const textVariants: Record<TextVariant, {
  fontSize: number;
  fontWeight: '400' | '500' | '600' | '700' | '800';
  lineHeight: number;
  letterSpacing: number;
}> = {
  displayXL: { fontSize: 40, fontWeight: '800', lineHeight: 48, letterSpacing: -1 },
  displayL:  { fontSize: 32, fontWeight: '700', lineHeight: 40, letterSpacing: -0.5 },
  displayM:  { fontSize: 24, fontWeight: '700', lineHeight: 32, letterSpacing: -0.25 },
  headingL:  { fontSize: 20, fontWeight: '600', lineHeight: 28, letterSpacing: -0.25 },
  headingM:  { fontSize: 18, fontWeight: '600', lineHeight: 26, letterSpacing: -0.25 },
  headingS:  { fontSize: 16, fontWeight: '600', lineHeight: 24, letterSpacing: 0 },
  bodyL:     { fontSize: 16, fontWeight: '400', lineHeight: 24, letterSpacing: 0 },
  bodyM:     { fontSize: 14, fontWeight: '400', lineHeight: 22, letterSpacing: 0 },
  bodyS:     { fontSize: 13, fontWeight: '400', lineHeight: 20, letterSpacing: 0 },
  captionL:  { fontSize: 12, fontWeight: '500', lineHeight: 18, letterSpacing: 0.25 },
  captionM:  { fontSize: 11, fontWeight: '400', lineHeight: 16, letterSpacing: 0.25 },
  label:     { fontSize: 10, fontWeight: '600', lineHeight: 14, letterSpacing: 1 },
  numericL:  { fontSize: 48, fontWeight: '700', lineHeight: 56, letterSpacing: -2 },
  numericM:  { fontSize: 32, fontWeight: '700', lineHeight: 38, letterSpacing: -1 },
  numericS:  { fontSize: 24, fontWeight: '600', lineHeight: 30, letterSpacing: -0.5 },
};
