// Design system constants for Learnora
export const COLORS = {
  primary: '#10B981', // Emerald Green
  primaryDark: '#059669',
  primaryLight: '#D1FAE5',
  primarySoft: '#ECFDF5',

  secondary: '#0F172A', // Dark Navy
  secondaryLight: '#1E293B',

  background: '#F8FAFC', // Off-white
  surface: '#FFFFFF',
  surfaceMuted: '#F1F5F9',

  text: '#0F172A',
  textSecondary: '#475569',
  textMuted: '#64748B',
  textLight: '#94A3B8',
  textInverse: '#FFFFFF',

  border: '#E2E8F0',
  borderLight: '#F1F5F9',

  success: '#10B981',
  successBg: '#ECFDF5',
  warning: '#F59E0B',
  warningBg: '#FFFBEB',
  error: '#EF4444',
  errorBg: '#FEF2F2',
  info: '#3B82F6',
  infoBg: '#EFF6FF',
};

export const GRADIENTS = {
  splash: ['#0B1120', '#0F172A', '#064E3B'],
  primary: ['#10B981', '#059669', '#047857'],
  primaryBright: ['#34D399', '#10B981', '#0D9488'],
  dark: ['#0F172A', '#1E293B', '#064E3B'],
  heroBanner: ['#0F172A', '#134E4A', '#059669'],
  softHeader: ['#ECFDF5', '#F0FDFA', '#F8FAFC'],
  cardGlow: ['#ECFDF5', '#FFFFFF'],
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const RADIUS = {
  xs: 6,
  sm: 10,
  md: 14,
  lg: 18,
  xl: 24,
  full: 999,
};

export const TYPOGRAPHY = {
  hero: { fontSize: 30, fontWeight: '800', letterSpacing: -0.5, color: COLORS.text },
  h1: { fontSize: 24, fontWeight: '700', letterSpacing: -0.3, color: COLORS.text },
  h2: { fontSize: 20, fontWeight: '700', letterSpacing: -0.2, color: COLORS.text },
  h3: { fontSize: 17, fontWeight: '600', color: COLORS.text },
  title: { fontSize: 15, fontWeight: '600', color: COLORS.text },
  body: { fontSize: 14, fontWeight: '400', lineHeight: 21, color: COLORS.textSecondary },
  bodyMedium: { fontSize: 14, fontWeight: '500', lineHeight: 20, color: COLORS.text },
  caption: { fontSize: 12, fontWeight: '500', color: COLORS.textMuted },
  small: { fontSize: 11, fontWeight: '600', color: COLORS.textMuted },
};

export const SHADOWS = {
  sm: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  md: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.07,
    shadowRadius: 10,
    elevation: 4,
  },
  lg: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 8,
  },
};
