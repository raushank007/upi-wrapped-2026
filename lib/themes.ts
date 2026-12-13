import { CardTheme, CardThemeId } from './types';

export const CARD_THEMES: Record<CardThemeId, CardTheme> = {
  'coral-prism': {
    id: 'coral-prism',
    name: 'Coral Prism',
    tagline: 'Warm sunset punch',
    isFree: true,
    bgGradient:
      'radial-gradient(circle at 15% 15%, rgba(255, 94, 91, 0.36), transparent 52%), radial-gradient(circle at 85% 85%, rgba(255, 155, 84, 0.28), transparent 55%), linear-gradient(155deg, #1A1115 0%, #141016 55%, #241318 100%)',
    surfaceBg: 'rgba(255, 255, 255, 0.06)',
    borderColor: 'rgba(255, 134, 110, 0.28)',
    accentColor: '#FF6B5B',
    secondaryAccent: '#FFB26B',
    textPrimary: '#FFF7F2',
    textMuted: '#C9B3AE',
    pillBg: 'rgba(255, 107, 91, 0.18)',
    pillText: '#FFD1C9',
    previewSwatch: 'linear-gradient(135deg, #FF5E5B 0%, #FF9B54 100%)',
  },
  'neon-contour': {
    id: 'neon-contour',
    name: 'Neon Contour',
    tagline: 'Electric lime & cyan',
    isFree: false,
    bgGradient:
      'radial-gradient(circle at 80% 18%, rgba(212, 255, 0, 0.22), transparent 46%), radial-gradient(circle at 18% 82%, rgba(0, 240, 255, 0.2), transparent 52%), linear-gradient(160deg, #0D1112 0%, #101517 60%, #0A1418 100%)',
    surfaceBg: 'rgba(212, 255, 0, 0.05)',
    borderColor: 'rgba(212, 255, 0, 0.3)',
    accentColor: '#D4FF00',
    secondaryAccent: '#00F0FF',
    textPrimary: '#F7FFE5',
    textMuted: '#A5B6AD',
    pillBg: 'rgba(212, 255, 0, 0.15)',
    pillText: '#E9FF70',
    previewSwatch: 'linear-gradient(135deg, #D4FF00 0%, #00F0FF 100%)',
  },
  'midnight-glass': {
    id: 'midnight-glass',
    name: 'Midnight Glass',
    tagline: 'Frosted indigo aura',
    isFree: false,
    bgGradient:
      'radial-gradient(circle at 20% 20%, rgba(139, 124, 255, 0.34), transparent 52%), radial-gradient(circle at 82% 78%, rgba(56, 189, 248, 0.25), transparent 50%), linear-gradient(160deg, #0E1020 0%, #121528 55%, #0D1829 100%)',
    surfaceBg: 'rgba(255, 255, 255, 0.07)',
    borderColor: 'rgba(167, 155, 255, 0.28)',
    accentColor: '#9B8CFF',
    secondaryAccent: '#38BDF8',
    textPrimary: '#F4F5FF',
    textMuted: '#B0B6D4',
    pillBg: 'rgba(155, 140, 255, 0.18)',
    pillText: '#D5CEFF',
    previewSwatch: 'linear-gradient(135deg, #8B7CFF 0%, #38BDF8 100%)',
  },
  'mint-silk': {
    id: 'mint-silk',
    name: 'Mint Silk',
    tagline: 'Crisp emerald flow',
    isFree: false,
    bgGradient:
      'radial-gradient(circle at 75% 16%, rgba(44, 229, 181, 0.3), transparent 50%), radial-gradient(circle at 18% 82%, rgba(167, 243, 208, 0.18), transparent 52%), linear-gradient(160deg, #0A1714 0%, #0E1F1B 58%, #091815 100%)',
    surfaceBg: 'rgba(44, 229, 181, 0.06)',
    borderColor: 'rgba(44, 229, 181, 0.28)',
    accentColor: '#2CE5B5',
    secondaryAccent: '#A7F3D0',
    textPrimary: '#EEFFF9',
    textMuted: '#9FC2B6',
    pillBg: 'rgba(44, 229, 181, 0.16)',
    pillText: '#9DF5DC',
    previewSwatch: 'linear-gradient(135deg, #2CE5B5 0%, #A7F3D0 100%)',
  },
};

export const THEME_LIST: CardTheme[] = Object.values(CARD_THEMES);
