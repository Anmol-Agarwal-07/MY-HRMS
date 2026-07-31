import CloseIcon from "@mui/icons-material/Close";
import SearchIcon from "@mui/icons-material/Search";
import InputAdornment from "@mui/material/InputAdornment";
import { TextField, type TextFieldProps } from "@mui/material";
import { useTheme } from "@mui/material/styles";

interface SearchFieldProps extends Omit<TextFieldProps, "value" | "onChange"> {
  value: string;
  onChange: (value: string) => void;
}

const SearchField = ({ value, onChange, sx, ...props }: SearchFieldProps) => {
  const theme = useTheme();

  return (
    <TextField
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Search"
      size="small"
      sx={{
        bgcolor: theme.palette.common.white,
        ...sx,
      }}
      slotProps={{
        input: {
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon
                sx={{
                  fontSize: 18,
                  color: theme.palette.text.secondary,
                }}
              />
            </InputAdornment>
          ),
          endAdornment: value ? (
            <InputAdornment position="end">
              <CloseIcon
                onClick={() => onChange("")}
                sx={{
                  fontSize: 14,
                  color: theme.palette.text.secondary,
                  cursor: "pointer",
                  transition: "color 0.2s",
                  "&:hover": {
                    color: theme.palette.text.primary,
                  },
                }}
              />
            </InputAdornment>
          ) : undefined,
        },
      }}
      {...props}
    />
  );
};

export default SearchField;
