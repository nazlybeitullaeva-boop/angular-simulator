export type Theme = 'Aura' | 'Nora' | 'Lara';

export type ColorMode = 'light' | 'dark';

export interface ThemeState {
  readonly theme: Theme;
  readonly colorMode: ColorMode;
}
