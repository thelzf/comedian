export const palettes = {
  dark: {
    bg: '#0A0A0A',
    card: '#151515',
    cardAlt: '#1C1C1C',
    border: '#2A2A2A',
    text: '#F5F5F5',
    muted: '#9A9A9A',
    yellow: '#FFD60A',
    purple: '#8B5CF6',
    pink: '#FF4D8D',
    tabBar: '#0F0F0F',
  },
  light: {
    bg: '#F6F6F2',
    card: '#FFFFFF',
    cardAlt: '#F0F0EA',
    border: '#E2E2DA',
    text: '#141414',
    muted: '#6B6B6B',
    yellow: '#E5B800',
    purple: '#7C3AED',
    pink: '#E11D74',
    tabBar: '#FFFFFF',
  },
};

// Texto escuro em cores claras (amarelo, rosa claro), branco nas escuras.
export function onColor(hex) {
  const n = parseInt(hex.replace('#', ''), 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.55 ? '#111111' : '#FFFFFF';
}
