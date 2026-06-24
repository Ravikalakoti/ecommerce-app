import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light", // "dark" karne se pura dark mode ho jayega
    primary: {
      main: "#1976d2", // Navbar, buttons ka main color
      light: "#42a5f5",
      dark: "#1565c0",
    },
    secondary: {
      main: "#f50057", // Accent color (badges, highlights)
    },
    background: {
      default: "#f5f5f5", // Page ka background
      paper: "#ffffff", // Cards/Paper components ka background
    },
    text: {
      primary: "#1a1a1a",
      secondary: "#5f6368",
    },
  },
  typography: {
    fontFamily: '"Poppins", "Roboto", "Helvetica", "Arial", sans-serif',
    h4: {
      fontWeight: 700,
    },
    h5: {
      fontWeight: 600,
    },
    h6: {
      fontWeight: 600,
    },
    button: {
      textTransform: "none", // Buttons CAPITAL mein nahi honge by default
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 10, // Cards, buttons sab thode rounded honge
  },
  spacing: 8, // Default spacing unit (8px ka multiple)
  components: {
    // Button ka default style override
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: "8px 20px",
        },
      },
    },
    // Card ka default shadow style
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
        },
      },
    },
    // Navbar (AppBar) ka style
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: "none",
        },
      },
    },
  },
});

export default theme;