import { defineTheme } from '@astryxdesign/core/theme';
import { neutralTheme } from '@astryxdesign/theme-neutral';

/**
 * Custom Meta Astryx theme for Innotech Club (CSE Department, GIET University).
 * Pairs UI/UX Pro Max Tech Startup typography (Space Grotesk + DM Sans + JetBrains Mono)
 * with Innotech's official gold (#FBD50A) and electric cyan-blue (#2E9DDE) identity.
 */
export const innotechTheme = defineTheme({
  name: 'innotech',
  extends: neutralTheme,
  typography: {
    scale: { base: 16, ratio: 1.2 },
    body: {
      family: '"DM Sans"',
      fallbacks: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    },
    heading: {
      family: '"Space Grotesk"',
      fallbacks: 'system-ui, -apple-system, sans-serif',
      weight: 'bold',
    },
    code: {
      family: '"JetBrains Mono"',
      fallbacks: 'ui-monospace, SFMono-Regular, Menlo, monospace',
    },
  },
  color: {
    accent: ['#0E6BA8', '#FBD50A'],
    neutralStyle: 'cool',
    contrast: 'standard',
  },
  motion: {
    tempo: 1,
    character: 'expressive',
  },
  radius: {
    base: 4,
    multiplier: 1.5,
  },
  tokens: {
    '--color-background-body': ['#F5F7FB', '#07090F'],
    '--color-background-surface': ['#FFFFFF', '#0E131F'],
    '--color-background-card': ['#FFFFFF', '#121827'],
    '--color-background-popover': ['#FFFFFF', '#121827'],
    '--color-background-muted': ['#EBF0F8', '#151D2F'],
    '--color-accent': ['#0E6BA8', '#FBD50A'],
    '--color-on-accent': ['#FFFFFF', '#07090F'],
    '--color-text-primary': ['#0F172A', '#F4F7FB'],
    '--color-text-secondary': ['#475569', '#A6B4CB'],
    '--color-text-accent': ['#0E6BA8', '#FBD50A'],
    '--color-border': ['rgba(15, 23, 42, 0.12)', 'rgba(148, 163, 184, 0.18)'],
    '--color-border-control': ['#64748B', '#475569'],
    '--radius-element': '0.75rem',
    '--radius-container': '1rem',
  },
  components: {
    button: {
      base: {
        fontWeight: '600',
        borderRadius: '9999px',
        minHeight: '44px',
        paddingInline: '1.25rem',
      },
      'variant:primary': {
        boxShadow: '0 8px 24px -8px color-mix(in srgb, var(--color-accent) 65%, transparent)',
      },
    },
    badge: {
      base: {
        fontWeight: '600',
        letterSpacing: '0.02em',
      },
    },
    card: {
      base: {
        borderRadius: '1.125rem',
      },
    },
  },
});
