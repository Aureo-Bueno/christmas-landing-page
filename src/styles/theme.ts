export const theme = {
  colors: {
    primary: "#C41E3A",
    secondary: "#165B33",
    accent: "#FFD700",
    light: "#FFFEF7",
    dark: "#1a1a1a",
    text: "#2c2c2c",
  },
  fonts: {
    primary: "'Segoe UI', 'Roboto', sans-serif",
    heading: "'Poppins', 'Arial', sans-serif",
  },
  breakpoints: {
    mobile: "480px",
    tablet: "768px",
    desktop: "1024px",
    wide: "1280px",
  },
  spacing: {
    xs: "8px",
    sm: "16px",
    md: "24px",
    lg: "32px",
    xl: "48px",
  },
} as const;

export type Theme = typeof theme;
