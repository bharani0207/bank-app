export const Colors = {
  light: {
    primary: '#6C5CE7',
    primaryGradient: ['#6C5CE7', '#A29BFE'],
    secondary: '#00CEC9',
    accent: '#FD79A8',
    success: '#00B894',
    warning: '#FDCB6E',
    danger: '#E17055',
    pending: '#FFEAA7',

    background: '#F8F9FE',
    surface: '#FFFFFF',
    surfaceVariant: 'rgba(255, 255, 255, 0.7)',
    card: 'rgba(255, 255, 255, 0.85)',
    glass: 'rgba(255, 255, 255, 0.25)',
    glassBorder: 'rgba(255, 255, 255, 0.4)',

    text: '#2D3436',
    textSecondary: '#636E72',
    textTertiary: '#B2BEC3',
    textInverse: '#FFFFFF',

    border: 'rgba(108, 92, 231, 0.1)',
    divider: 'rgba(0, 0, 0, 0.06)',
    shadow: 'rgba(108, 92, 231, 0.15)',

    income: '#00B894',
    incomeLight: 'rgba(0, 184, 148, 0.12)',
    expense: '#E17055',
    expenseLight: 'rgba(225, 112, 85, 0.12)',

    tabBar: 'rgba(255, 255, 255, 0.92)',
    tabBarBorder: 'rgba(108, 92, 231, 0.08)',
    statusBar: 'dark-content',
  },
  dark: {
    primary: '#A29BFE',
    primaryGradient: ['#6C5CE7', '#A29BFE'],
    secondary: '#81ECEC',
    accent: '#FD79A8',
    success: '#55EFC4',
    warning: '#FFEAA7',
    danger: '#FF7675',
    pending: '#FFEAA7',

    background: '#0A0A1A',
    surface: '#16162A',
    surfaceVariant: 'rgba(22, 22, 42, 0.8)',
    card: 'rgba(30, 30, 60, 0.65)',
    glass: 'rgba(30, 30, 60, 0.4)',
    glassBorder: 'rgba(162, 155, 254, 0.15)',

    text: '#FFFFFF',
    textSecondary: '#B2BEC3',
    textTertiary: '#636E72',
    textInverse: '#0A0A1A',

    border: 'rgba(162, 155, 254, 0.12)',
    divider: 'rgba(255, 255, 255, 0.06)',
    shadow: 'rgba(0, 0, 0, 0.4)',

    income: '#55EFC4',
    incomeLight: 'rgba(85, 239, 196, 0.15)',
    expense: '#FF7675',
    expenseLight: 'rgba(255, 118, 117, 0.15)',

    tabBar: 'rgba(16, 16, 32, 0.92)',
    tabBarBorder: 'rgba(162, 155, 254, 0.1)',
    statusBar: 'light-content',
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 48,
};

export const FontSize = {
  xs: 10,
  sm: 12,
  md: 14,
  lg: 16,
  xl: 18,
  xxl: 22,
  xxxl: 28,
  hero: 36,
  display: 48,
};

export const BorderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  pill: 50,
  circle: 9999,
};

export const Shadows = {
  sm: {
    shadowColor: '#6C5CE7',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  md: {
    shadowColor: '#6C5CE7',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 4,
  },
  lg: {
    shadowColor: '#6C5CE7',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 24,
    elevation: 8,
  },
  glow: {
    shadowColor: '#6C5CE7',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
};

export const Categories = [
  { id: 'food', label: 'Food', icon: 'fast-food', color: '#FF6B6B' },
  { id: 'travel', label: 'Travel', icon: 'airplane', color: '#4ECDC4' },
  { id: 'bills', label: 'Bills', icon: 'receipt', color: '#FFE66D' },
  { id: 'salary', label: 'Salary', icon: 'wallet', color: '#95E1D3' },
  { id: 'shopping', label: 'Shopping', icon: 'cart', color: '#DDA0DD' },
  { id: 'others', label: 'Others', icon: 'ellipsis-horizontal-circle', color: '#98D8C8' },
];

export const PaymentMethods = [
  { id: 'upi', label: 'UPI', icon: 'phone-portrait' },
  { id: 'cash', label: 'Cash', icon: 'cash' },
  { id: 'debit_card', label: 'Debit Card', icon: 'card' },
  { id: 'credit_card', label: 'Credit Card', icon: 'card-outline' },
  { id: 'net_banking', label: 'Net Banking', icon: 'globe' },
];

export const StatusTypes = [
  { id: 'success', label: 'Success', color: '#00B894' },
  { id: 'pending', label: 'Pending', color: '#FDCB6E' },
  { id: 'failed', label: 'Failed', color: '#E17055' },
];
