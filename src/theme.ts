// theme.ts
import { createTheme } from "@mui/material/styles";

const PRIMARY = "#E9272F";
const PRIMARY_DARK = "#c81f26";

const theme = createTheme({
  palette: {
    primary: {
      main: PRIMARY,
      dark: PRIMARY_DARK,
      contrastText: "#FFFFFF",
    },
    secondary: {
      main: "#6B7280",
      contrastText: "#FFFFFF",
    },
    error: {
      main: "#D32F2F",
    },
    background: {
      default: "#fcfcfc",
      paper: "#F5F7FA",
    },
    text: {
      primary: "#111827",
      secondary: "#737373",
    },
  },

  shape: {
    borderRadius: 12,
  },

  typography: {
    fontFamily: `"Poppins", sans-serif`,
    fontSize: 14,
    body1: {
      fontSize: "14px",
      fontWeight: 400,
    },
    body2: {
      fontSize: "14px",
      fontWeight: 400,
    },
    button: {
      textTransform: "none",
      fontWeight: 500,
    },
  },

  components: {
    MuiButton: {
      defaultProps: {
        variant: "contained",
        fullWidth: true,
        color: "primary",
      },
      styleOverrides: {
        root: {
          height: 40,
          borderRadius: 8,
          textAlign: "center",
          textTransform: "none",
          fontWeight: 500,

          "&.Mui-disabled": {
            backgroundColor: "rgba(233, 39, 47, 0.6)",
            color: "#FFFFFF",
            cursor: "not-allowed",
          },
        },
        containedPrimary: {
          backgroundColor: PRIMARY,
          "&:hover": {
            backgroundColor: PRIMARY_DARK,
          },
        },
      },
    },

    MuiTabs: {
      styleOverrides: {
        root: {
          height: "31px",
          minHeight: "31px",
        },
        indicator: {
          display: "none",
        },
      },
    },

    MuiTab: {
      defaultProps: {
        disableRipple: true,
      },
      styleOverrides: {
        root: {
          textTransform: "none",
          minHeight: "31px",
          height: "31px",
          padding: "0 12px",
          fontWeight: 400,
          opacity: 1,
          color: "#111827",
          transition: "color 0.2s",
          "&.Mui-selected": {
            fontWeight: 500,
            color: PRIMARY,
          },
          "&:hover": {
            color: PRIMARY,
          },
        },
      },
    },

    MuiTextField: {
      defaultProps: {
        variant: "outlined",
        fullWidth: true,
      },
    },

    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: "#FFFFFF",
          borderRadius: "10px",
          fontSize: "16px",

          "&.MuiInputBase-multiline": {
            padding: 0,
          },

          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: "#D1D5DB",
          },

          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "#9CA3AF",
          },

          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: PRIMARY,
            borderWidth: 1,
          },

          "&.Mui-error .MuiOutlinedInput-notchedOutline": {
            borderColor: "#D32F2F",
          },

          "& .MuiInputBase-input::placeholder": {
            color: "#212529",
            opacity: 0.75,
          },
        },

        input: {
          padding: "8px 11px",
        },
      },
    },

    MuiIconButton: {
      styleOverrides: {
        root: {
          color: "#6B7280",
          "&:hover": {
            color: PRIMARY,
          },
        },
      },
    },
  },
});

export default theme;
