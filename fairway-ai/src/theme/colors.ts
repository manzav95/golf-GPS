export const palette = {
  // Greens
  green50: '#F0FDF4',
  green100: '#DCFCE7',
  green200: '#BBF7D0',
  green300: '#86EFAC',
  green400: '#4ADE80',
  green500: '#22C55E',
  green600: '#16A34A',
  green700: '#15803D',
  green800: '#166534',
  green900: '#14532D',

  // Forest greens (primary brand)
  forest50: '#ECFDF5',
  forest100: '#D1FAE5',
  forest200: '#A7F3D0',
  forest300: '#6EE7B7',
  forest400: '#34D399',
  forest500: '#10B981',
  forest600: '#059669',
  forest700: '#047857',
  forest800: '#065F46',
  forest900: '#064E3B',

  // Blues
  sky50: '#F0F9FF',
  sky100: '#E0F2FE',
  sky200: '#BAE6FD',
  sky300: '#7DD3FC',
  sky400: '#38BDF8',
  sky500: '#0EA5E9',
  sky600: '#0284C7',
  sky700: '#0369A1',
  sky800: '#075985',
  sky900: '#0C4A6E',

  // Ambers (score indicators)
  amber50: '#FFFBEB',
  amber100: '#FEF3C7',
  amber200: '#FDE68A',
  amber300: '#FCD34D',
  amber400: '#FBBF24',
  amber500: '#F59E0B',
  amber600: '#D97706',
  amber700: '#B45309',

  // Reds
  red50: '#FEF2F2',
  red400: '#F87171',
  red500: '#EF4444',
  red600: '#DC2626',

  // Purples
  purple400: '#A78BFA',
  purple500: '#8B5CF6',
  purple600: '#7C3AED',

  // Neutrals
  neutral0: '#FFFFFF',
  neutral50: '#FAFAFA',
  neutral100: '#F4F4F5',
  neutral200: '#E4E4E7',
  neutral300: '#D4D4D8',
  neutral400: '#A1A1AA',
  neutral500: '#71717A',
  neutral600: '#52525B',
  neutral700: '#3F3F46',
  neutral800: '#27272A',
  neutral900: '#18181B',
  neutral950: '#09090B',

  // Dark backgrounds (night mode)
  dark0: '#0D1117',
  dark1: '#161B22',
  dark2: '#21262D',
  dark3: '#30363D',
  dark4: '#484F58',

  // Warm whites (day mode)
  warm0: '#FAFAF8',
  warm1: '#F5F5F2',
  warm2: '#EFEFEC',

  // Score colors
  eagle: '#F59E0B',
  birdie: '#EF4444',
  par: '#6B7280',
  bogey: '#3B82F6',
  double: '#7C3AED',
  triple: '#14B8A6',
} as const;

export type ColorTheme = {
  background: {
    primary: string;
    surface: string;
    elevated: string;
    overlay: string;
    modal: string;
  };
  brand: {
    primary: string;
    primaryDark: string;
    secondary: string;
    accent: string;
  };
  text: {
    primary: string;
    secondary: string;
    tertiary: string;
    inverse: string;
    brand: string;
  };
  border: {
    default: string;
    subtle: string;
    strong: string;
  };
  golf: {
    fairway: string;
    fairwayDark: string;
    green: string;
    greenDark: string;
    bunker: string;
    water: string;
    waterDark: string;
    rough: string;
    roughDark: string;
    teeBox: string;
    sky: string;
  };
  score: {
    eagle: string;
    birdie: string;
    par: string;
    bogey: string;
    double: string;
    triple: string;
  };
  ui: {
    success: string;
    warning: string;
    error: string;
    info: string;
  };
  glass: {
    background: string;
    border: string;
    tint: string;
  };
};

export const lightColors: ColorTheme = {
  background: {
    primary: '#FAFAF8',
    surface: '#FFFFFF',
    elevated: '#F4F4F2',
    overlay: 'rgba(0,0,0,0.4)',
    modal: 'rgba(0,0,0,0.6)',
  },
  brand: {
    primary: '#1A6B3C',
    primaryDark: '#0F5530',
    secondary: '#0EA5E9',
    accent: '#F59E0B',
  },
  text: {
    primary: '#0F172A',
    secondary: '#475569',
    tertiary: '#94A3B8',
    inverse: '#FFFFFF',
    brand: '#1A6B3C',
  },
  border: {
    default: '#E2E8F0',
    subtle: '#F1F5F9',
    strong: '#CBD5E1',
  },
  golf: {
    fairway: '#5CB87A',
    fairwayDark: '#3D8B5A',
    green: '#2E7D52',
    greenDark: '#1A5E3A',
    bunker: '#E8D5A3',
    water: '#60A5FA',
    waterDark: '#2563EB',
    rough: '#4A8C5C',
    roughDark: '#2D6E42',
    teeBox: '#8B6914',
    sky: '#BAE6FD',
  },
  score: {
    eagle: '#F59E0B',
    birdie: '#EF4444',
    par: '#6B7280',
    bogey: '#3B82F6',
    double: '#7C3AED',
    triple: '#14B8A6',
  },
  ui: {
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
    info: '#3B82F6',
  },
  glass: {
    background: 'rgba(255,255,255,0.72)',
    border: 'rgba(255,255,255,0.3)',
    tint: 'rgba(255,255,255,0.1)',
  },
};

export const darkColors: ColorTheme = {
  background: {
    primary: '#0D1117',
    surface: '#161B22',
    elevated: '#21262D',
    overlay: 'rgba(0,0,0,0.6)',
    modal: 'rgba(0,0,0,0.8)',
  },
  brand: {
    primary: '#34D399',
    primaryDark: '#10B981',
    secondary: '#38BDF8',
    accent: '#FBBF24',
  },
  text: {
    primary: '#F8FAFC',
    secondary: '#94A3B8',
    tertiary: '#475569',
    inverse: '#0F172A',
    brand: '#34D399',
  },
  border: {
    default: '#30363D',
    subtle: '#21262D',
    strong: '#484F58',
  },
  golf: {
    fairway: '#3A7D52',
    fairwayDark: '#2D6A42',
    green: '#2A6E45',
    greenDark: '#1E5234',
    bunker: '#B8A070',
    water: '#1D4ED8',
    waterDark: '#1E3A8A',
    rough: '#2D5C3A',
    roughDark: '#1E4028',
    teeBox: '#78590F',
    sky: '#1E3A5F',
  },
  score: {
    eagle: '#FBBF24',
    birdie: '#F87171',
    par: '#9CA3AF',
    bogey: '#60A5FA',
    double: '#A78BFA',
    triple: '#2DD4BF',
  },
  ui: {
    success: '#34D399',
    warning: '#FBBF24',
    error: '#F87171',
    info: '#60A5FA',
  },
  glass: {
    background: 'rgba(22,27,34,0.80)',
    border: 'rgba(255,255,255,0.08)',
    tint: 'rgba(255,255,255,0.04)',
  },
};
