import { createTheme } from "@mui/material/styles";

const nothingOrange = "#FF6A00";
const coffee = "#6F4E37";

export function buildTheme(mode: "light" | "dark") {
  const isDark = mode === "dark";

  return createTheme({
    palette: {
      mode,
      primary: { main: nothingOrange },
      secondary: { main: coffee },
      background: {
        default: isDark ? "#0E0B09" : "#FBF7F2",
        paper: isDark ? "#15100D" : "#FFFFFF",
      },
      text: {
        primary: isDark ? "#F5EFE9" : "#1D1410",
        secondary: isDark ? "rgba(245,239,233,0.72)" : "rgba(29,20,16,0.72)",
      },
      divider: isDark ? "rgba(245,239,233,0.14)" : "rgba(29,20,16,0.12)",
    },
    shape: { borderRadius: 14 },
    typography: {
      fontFamily:
        'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji"',
      h1: { fontWeight: 800, letterSpacing: -0.8 },
      h2: { fontWeight: 800, letterSpacing: -0.6 },
      h3: { fontWeight: 800, letterSpacing: -0.3 },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            backgroundImage: isDark
              ? "radial-gradient(900px circle at 20% 10%, rgba(255,106,0,0.08), transparent 50%), radial-gradient(900px circle at 80% 25%, rgba(111,78,55,0.10), transparent 55%)"
              : "radial-gradient(900px circle at 20% 10%, rgba(255,106,0,0.10), transparent 50%), radial-gradient(900px circle at 80% 25%, rgba(111,78,55,0.10), transparent 55%)",
            backgroundAttachment: "fixed",
          },
          "::selection": {
            background: "rgba(255,106,0,0.28)",
          },
        },
      },
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: { textTransform: "none", borderRadius: 999 },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 18,
            border: "1px solid",
            borderColor: isDark ? "rgba(245,239,233,0.14)" : "rgba(29,20,16,0.12)",
            backgroundImage: "none",
          },
        },
      },
    },
  });
}

