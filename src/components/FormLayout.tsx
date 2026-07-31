import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Button,
} from "@mui/material";
import Cancel from "@mui/icons-material/Cancel";
import type { ReactNode } from "react";

interface FormLayoutProps {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  submitText?: string;
  cancelText?: string;
  loading?: boolean;
  disableSubmit?: boolean;
  formId?: string;
}

const FormLayout = ({
  open,
  title,
  onClose,
  children,
  submitText = "Submit",
  cancelText = "Cancel",
  loading = false,
  disableSubmit = false,
  formId,
}: FormLayoutProps) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      slotProps={{
        paper: {
          sx: {
            maxHeight: "90vh",
            display: "flex",
            flexDirection: "column",
          },
        },
      }}
    >
      <DialogTitle
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          pr: 1,
          typography: "h6",
        }}
      >
        {title}
        <IconButton disableRipple onClick={onClose}>
          <Cancel />
        </IconButton>
      </DialogTitle>
      <DialogContent
        dividers
        sx={{
          flex: 1,
          overflowY: "auto",
        }}
      >
        {children}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} variant="outlined">
          {cancelText}
        </Button>
        <Button
          variant="contained"
          color="error"
          type="submit"
          form={formId}
          disabled={disableSubmit || loading}
        >
          {submitText}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default FormLayout;
