export const THEME_STORAGE_KEY = 'portfolio-theme';
export const THEMES = ['light', 'dark'] as const;
export type Theme = (typeof THEMES)[number];

export function parseTheme(value: unknown): Theme | undefined {
  return THEMES.includes(value as Theme) ? (value as Theme) : undefined;
}

/* Runs inline before first paint so a saved dark preference never flashes the cream theme.
   Light stays the default because the cream canvas is the portfolio's primary identity. */
export const themeBootScript = `try{var t=localStorage.getItem('${THEME_STORAGE_KEY}');if(t==='dark'||t==='light')document.documentElement.dataset.theme=t}catch(e){}`;
