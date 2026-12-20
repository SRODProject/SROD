export type ThemePreference = 'light' | 'dark' | 'auto';
export type DensityPreference = 'compact' | 'standard' | 'comfort';
export type MotionPreference = 'standard' | 'reduced' | 'off';

export interface SrodPreferences {
  theme: ThemePreference;
  density: DensityPreference;
  textScale: number;
  motion: MotionPreference;
}

export const preferenceDefaults: SrodPreferences = {
  theme: 'light',
  density: 'standard',
  textScale: 100,
  motion: 'standard',
};
