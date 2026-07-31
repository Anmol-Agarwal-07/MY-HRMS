import CloseIcon from "@mui/icons-material/Close";
import SearchIcon from "@mui/icons-material/Search";
import InputAdornment from "@mui/material/InputAdornment";
import { TextField, type TextFieldProps } from "@mui/material";

interface SearchFieldProps extends Omit<TextFieldProps, "value" | "onChange"> {
  value: string;
  onChange: (value: string) => void;
}

const SearchField = ({ value, onChange, sx, ...props }: SearchFieldProps) => {
  return (
    <TextField
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Search"
      size="small"
      sx={{
        bgcolor: "#fff",
        ...sx,
      }}
      slotProps={{
        input: {
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon
                sx={{
                  fontSize: 18,
                  color: "#6B7280",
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
                  color: "#6B7280",
                  cursor: "pointer",
                  "&:hover": {
                    color: "#111827",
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
