import { Tenant } from "@prisma/client";

/**
 * Tokens de design par défaut
 */
export const defaultTheme = {
  colors: {
    primary: "222 47% 11%", // Noir profond
    secondary: "210 40% 96%", // Gris clair
    neutral: "0 0% 50%",
    accent: "24 100% 50%", // Orange
  },
  fonts: {
    heading: "system-ui, sans-serif",
    body: "system-ui, sans-serif",
  },
  radius: "0.5rem",
  spacing: {
    section: "4rem",
  },
};

export type ThemeTokens = typeof defaultTheme;

/**
 * Merge le thème par défaut avec le thème du tenant
 */
export function mergeTheme(tenantTheme: unknown): ThemeTokens {
  if (!tenantTheme || typeof tenantTheme !== "object") {
    return defaultTheme;
  }

  return {
    colors: {
      ...defaultTheme.colors,
      ...(typeof (tenantTheme as Record<string, unknown>).colors === "object"
        ? (tenantTheme as Record<string, Record<string, string>>).colors
        : {}),
    },
    fonts: {
      ...defaultTheme.fonts,
      ...(typeof (tenantTheme as Record<string, unknown>).fonts === "object"
        ? (tenantTheme as Record<string, Record<string, string>>).fonts
        : {}),
    },
    radius:
      typeof (tenantTheme as Record<string, unknown>).radius === "string"
        ? (tenantTheme as Record<string, string>).radius
        : defaultTheme.radius,
    spacing: {
      ...defaultTheme.spacing,
      ...(typeof (tenantTheme as Record<string, unknown>).spacing === "object"
        ? (tenantTheme as Record<string, Record<string, string>>).spacing
        : {}),
    },
  };
}

/**
 * Génère les variables CSS à partir des tokens
 */
export function generateCSSVariables(theme: ThemeTokens): Record<string, string> {
  return {
    "--primary": theme.colors.primary,
    "--secondary": theme.colors.secondary,
    "--neutral": theme.colors.neutral,
    "--accent": theme.colors.accent,
    "--font-heading": theme.fonts.heading,
    "--font-body": theme.fonts.body,
    "--radius": theme.radius,
    "--spacing-section": theme.spacing.section,
  };
}

/**
 * Convertit les variables CSS en style inline
 */
export function themeToStyle(tenant: Tenant | null): React.CSSProperties {
  const theme = mergeTheme(tenant?.theme);
  const vars = generateCSSVariables(theme);

  return vars as React.CSSProperties;
}

