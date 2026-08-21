type ThemePreference = "light" | "dark" | "system";

function readTheme(value: string | undefined): ThemePreference {
  if (value === "light" || value === "dark" || value === "system") {
    return value;
  }
  return "system";
}

export const env = {
  apiBaseUrl: (import.meta.env.VITE_API_BASE_URL as string | undefined)?.trim() || "",
  appName: (import.meta.env.VITE_APP_NAME as string | undefined)?.trim() || "Food Delivery",
  defaultTheme: readTheme(import.meta.env.VITE_DEFAULT_THEME as string | undefined)
} as const;
