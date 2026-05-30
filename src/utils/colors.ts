export type ColorPalette = {
  background: string;
  surface: string;
  text: string;
  textSecondary: string;
  textMuted: string;
  border: string;
  borderInput: string;
  primary: string;
  onPrimary: string;
  tag: string;
  error: string;
  errorBorder: string;
  icon: string;
  iconOnPrimary: string;
};

const LIGHT: ColorPalette = {
  background: "#fff",
  surface: "#efefef",
  text: "#333",
  textSecondary: "#000",
  textMuted: "#666",
  border: "#e6e6e6",
  borderInput: "#ccc",
  primary: "#000",
  onPrimary: "#fff",
  tag: "#e6e6e6",
  error: "#c00",
  errorBorder: "#c00",
  icon: "#212121",
  iconOnPrimary: "#fff",
};

const DARK: ColorPalette = {
  background: "#121212",
  surface: "#2a2a2a",
  text: "#e8e8e8",
  textSecondary: "#fff",
  textMuted: "#a0a0a0",
  border: "#3a3a3a",
  borderInput: "#444",
  primary: "#fff",
  onPrimary: "#121212",
  tag: "#3a3a3a",
  error: "#ff6b6b",
  errorBorder: "#ff6b6b",
  icon: "#e8e8e8",
  iconOnPrimary: "#121212",
};

export function getColors(isDarkMode: boolean): ColorPalette {
  return isDarkMode ? DARK : LIGHT;
}

// Optional: keep old names for gradual migration
export const COLORS = {
  white: LIGHT.background,
  black: LIGHT.primary,
  gray: LIGHT.surface,
} as const;
