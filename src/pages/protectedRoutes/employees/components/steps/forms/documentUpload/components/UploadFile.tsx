// React
import { useCallback, useEffect, useMemo, useState } from "react";

// Third-party libraries
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import { Box, Chip, Stack, Typography } from "@mui/material";
import { useDropzone } from "react-dropzone";

interface UploadFileProps {
  value: File | string | null;
  onChange: (file: File | null) => void;
  accept?: Record<string, string[]>;
  maxSize?: number;
  disabled?: boolean;
  helperText?: string;
  displayName?: string;
}

const UploadFile = ({
  value,
  onChange,
  accept,
  maxSize = 10 * 1024 * 1024,
  disabled = false,
  helperText,
  displayName,
}: UploadFileProps) => {
  const [previewUrl, setPreviewUrl] = useState<string>();

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      onChange(acceptedFiles[0] ?? null);
    },
    [onChange],
  );

  useEffect(() => {
    if (!value) {
      setPreviewUrl(undefined);
      return;
    }

    if (typeof value === "string") {
      setPreviewUrl(value);
      return;
    }

    const url = URL.createObjectURL(value);
    setPreviewUrl(url);

    return () => URL.revokeObjectURL(url);
  }, [value]);

  const isExistingFile = typeof value === "string";
  const isNewFile = value instanceof File;

  const extension = useMemo(() => {
    if (!value) return "";

    if (isNewFile) {
      return value.name.split(".").pop()?.toLowerCase() ?? "";
    }

    const cleanUrl = value.split("?")[0];
    return cleanUrl.split(".").pop()?.toLowerCase() ?? "";
  }, [value, isNewFile]);

  const isImage = ["jpg", "jpeg", "png", "gif", "webp"].includes(extension);
  const isPdf = extension === "pdf";

  const fileName = useMemo(() => {
    if (!value) return "";

    if (value instanceof File) return value.name;

    return displayName || "Current Document";
  }, [value, displayName]);

  const fileSize = isNewFile
    ? `${(value.size / 1024 / 1024).toFixed(2)} MB`
    : null;

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    multiple: false,
    disabled,
    accept,
    maxSize,
    onDrop,
  });

  return (
    <Stack spacing={1}>
      <Box
        {...getRootProps()}
        sx={{
          border: "2px dashed",
          borderColor: isDragActive ? "primary.main" : "divider",
          borderRadius: 2,
          p: 4,
          textAlign: "center",
          cursor: disabled ? "not-allowed" : "pointer",
          transition: "0.2s",
          bgcolor: isDragActive ? "action.hover" : "background.paper",
          "&:hover": {
            borderColor: disabled ? "divider" : "primary.main",
          },
        }}
      >
        <input {...getInputProps()} />

        <CloudUploadOutlinedIcon color="primary" sx={{ fontSize: 42, mb: 1 }} />

        <Typography fontWeight={600}>
          {value
            ? "Click or drag another file to replace"
            : isDragActive
              ? "Drop your file here"
              : "Drag & drop a file here"}
        </Typography>

        <Typography variant="body2" color="text.secondary">
          {value ? "Replace selected file" : "or click to browse"}
        </Typography>
      </Box>

      {helperText && (
        <Typography variant="caption" color="text.secondary">
          {helperText}
        </Typography>
      )}

      {value && (
        <Box
          sx={{
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 2,
            overflow: "hidden",
          }}
        >
          <Box
            sx={{
              height: 220,
              bgcolor: "grey.100",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {isExistingFile ? (
              <Box
                component="iframe"
                src={previewUrl}
                sx={{
                  width: "100%",
                  height: "100%",
                  border: 0,
                }}
              />
            ) : isImage ? (
              <Box
                component="img"
                src={previewUrl}
                alt={fileName}
                sx={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                }}
              />
            ) : isPdf ? (
              <Box
                component="iframe"
                src={previewUrl}
                sx={{
                  width: "100%",
                  height: "100%",
                  border: 0,
                }}
              />
            ) : (
              <CloudUploadOutlinedIcon
                sx={{
                  fontSize: 72,
                  color: "text.secondary",
                }}
              />
            )}
          </Box>

          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            p={2}
          >
            <Box>
              <Typography fontWeight={600}>{fileName}</Typography>

              {fileSize && (
                <Typography variant="body2" color="text.secondary">
                  {fileSize}
                </Typography>
              )}
            </Box>

            {isExistingFile ? (
              <Chip label="Current Document" color="success" size="small" />
            ) : (
              <Typography
                variant="caption"
                color="success.main"
                fontWeight={600}
              >
                Ready to upload
              </Typography>
            )}
          </Stack>
        </Box>
      )}
    </Stack>
  );
};

export default UploadFile;
