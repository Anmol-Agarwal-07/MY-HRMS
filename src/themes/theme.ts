import { createTheme } from "@mui/material/styles";
import { COLORS } from "./colors";

const theme = createTheme({
  palette: {
    primary: {
      main: COLORS.BRAND.PRIMARY,
      dark: COLORS.BRAND.PRIMARY_DARK,
      contrastText: COLORS.COMMON.WHITE,
    },

    secondary: {
      main: COLORS.TEXT.SECONDARY,
      contrastText: COLORS.COMMON.WHITE,
    },

    error: {
      main: COLORS.STATUS.ERROR,
    },

    success: {
      main: COLORS.STATUS.SUCCESS,
    },

    background: {
      default: COLORS.BACKGROUND.DEFAULT,
      paper: COLORS.BACKGROUND.SURFACE,
    },

    text: {
      primary: COLORS.TEXT.PRIMARY,
      secondary: COLORS.TEXT.SECONDARY,
    },

    divider: COLORS.BORDER.DEFAULT,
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
            backgroundColor: "rgba(30, 78, 140, 0.55)",
            color: COLORS.COMMON.WHITE,
            cursor: "not-allowed",
          },
        },

        containedPrimary: {
          backgroundColor: COLORS.BRAND.PRIMARY,

          "&:hover": {
            backgroundColor: COLORS.BRAND.PRIMARY_DARK,
          },
        },
      },
    },

    MuiTabs: {
      styleOverrides: {
        root: {
          height: 31,
          minHeight: 31,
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
          minHeight: 31,
          height: 31,
          padding: "0 12px",
          fontWeight: 400,
          opacity: 1,
          color: COLORS.TEXT.PRIMARY,
          transition: "color .2s",

          "&.Mui-selected": {
            fontWeight: 500,
            color: COLORS.BRAND.PRIMARY,
          },

          "&:hover": {
            color: COLORS.BRAND.PRIMARY,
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
          backgroundColor: COLORS.COMMON.WHITE,
          borderRadius: 10,
          fontSize: 16,

          "&.MuiInputBase-multiline": {
            padding: 0,
          },

          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: COLORS.BORDER.DEFAULT,
          },

          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: COLORS.BORDER.DARK,
          },

          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: COLORS.BRAND.PRIMARY,
            borderWidth: 1,
          },

          "&.Mui-error .MuiOutlinedInput-notchedOutline": {
            borderColor: COLORS.STATUS.ERROR,
          },

          "& .MuiInputBase-input::placeholder": {
            color: COLORS.TEXT.PLACEHOLDER,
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
          color: COLORS.TEXT.SECONDARY,

          "&:hover": {
            color: COLORS.BRAND.PRIMARY,
          },
        },
      },
    },
  },
});

export default theme;
