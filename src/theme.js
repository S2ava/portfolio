// ─── DARK THEME ───────────────────────────────────────────────────────────────
const darkTokens = {
  accent:    '#c8f542',
  accentA1:  'rgba(200,245,66,0.1)',
  accentA15: 'rgba(200,245,66,0.15)',
  accentA2:  'rgba(200,245,66,0.2)',
  accentA25: 'rgba(200,245,66,0.25)',
  accentA3:  'rgba(200,245,66,0.3)',
  accentA4:  'rgba(200,245,66,0.4)',
  accentA6:  'rgba(200,245,66,0.6)',

  bg:          '#0a0a0a',
  surface:     '#141414',
  formInput:   '#0a0a0a',
  text:        '#f5f2ed',
  textMuted:   'rgba(245,242,237,0.5)',
  textFaint:   'rgba(245,242,237,0.3)',
  textSubtle:  'rgba(245,242,237,0.25)',
  textPlaceholder: 'rgba(245,242,237,0.18)',
  border:      'rgba(255,255,255,0.08)',
  borderStrong:'rgba(255,255,255,0.15)',
  navBg:       'rgba(10,10,10,0.92)',
  navBorder:   'rgba(255,255,255,0.06)',
  cardGradient:'linear-gradient(to top, rgba(10,10,10,0.85) 0%, rgba(10,10,10,0.1) 50%, transparent 100%)',
  mobileMenu:  '#0a0a0a',
  headlineStroke: 'rgba(245,242,237,0.3)',
  scrollTrack: '#0a0a0a',
  scrollThumb: '#333',
  isDark:      true,
}

// ─── LIGHT THEME ──────────────────────────────────────────────────────────────
const lightTokens = {
  accent:    '#7c3aed',
  accentA1:  'rgba(124,58,237,0.1)',
  accentA15: 'rgba(124,58,237,0.15)',
  accentA2:  'rgba(124,58,237,0.2)',
  accentA25: 'rgba(124,58,237,0.25)',
  accentA3:  'rgba(124,58,237,0.3)',
  accentA4:  'rgba(124,58,237,0.4)',
  accentA6:  'rgba(124,58,237,0.6)',

  bg:          '#f5f2ed',
  surface:     '#ece9e1',
  formInput:   '#ffffff',
  text:        '#0d0d0a',
  textMuted:   'rgba(13,13,10,0.6)',
  textFaint:   'rgba(13,13,10,0.45)',
  textSubtle:  'rgba(13,13,10,0.32)',
  textPlaceholder: 'rgba(13,13,10,0.28)',
  border:      'rgba(0,0,0,0.1)',
  borderStrong:'rgba(0,0,0,0.22)',
  navBg:       'rgba(245,242,237,0.95)',
  navBorder:   'rgba(0,0,0,0.08)',
  cardGradient:'linear-gradient(to top, rgba(10,10,10,0.75) 0%, rgba(10,10,10,0.05) 50%, transparent 100%)',
  mobileMenu:  '#f5f2ed',
  headlineStroke: 'rgba(13,13,10,0.2)',
  scrollTrack: '#e8e5de',
  scrollThumb: '#aaa',
  isDark:      false,
}

export function buildTheme(lang, isDark) {
  const tokens = isDark ? darkTokens : lightTokens
  return {
    ...tokens,
    dark: '#0a0a0a',
    fontDisplay: lang === 'ua' ? "'Oswald', sans-serif" : "'Bebas Neue', cursive",
    fontBody: "'DM Sans', sans-serif",
    headlineLineHeight: lang === 'ua' ? '1.05' : '0.92',
  }
}

export const theme = buildTheme('en', true)
