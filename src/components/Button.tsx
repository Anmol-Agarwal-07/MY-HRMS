import {
  Button as MuiButton,
  type ButtonProps as MuiButtonProps,
} from "@mui/material";

const Button = ({ children, ...props }: MuiButtonProps) => {
  return <MuiButton {...props}>{children}</MuiButton>;
};

export default Button;
