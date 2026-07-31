import { useField } from "formik";
import {
  TextField,
  IconButton,
  InputAdornment,
  type TextFieldProps,
} from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { useState } from "react";

interface InputProps extends Omit<TextFieldProps, "name"> {
  name: string;
}

const Input = ({
  name,
  type = "text",
  multiline = false,
  rows,
  ...rest
}: InputProps) => {
  const [field] = useField(name);
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";

  return (
    <TextField
      {...field}
      {...rest}
      fullWidth
      variant="outlined"
      type={isPassword ? (showPassword ? "text" : "password") : type}
      multiline={multiline}
      rows={multiline ? rows : undefined}
      slotProps={{
        input: {
          endAdornment: isPassword ? (
            <InputAdornment position="end">
              <IconButton
                edge="end"
                size="small"
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? (
                  <VisibilityOff fontSize="small" />
                ) : (
                  <Visibility fontSize="small" />
                )}
              </IconButton>
            </InputAdornment>
          ) : undefined,
        },
      }}
    />
  );
};

export default Input;
