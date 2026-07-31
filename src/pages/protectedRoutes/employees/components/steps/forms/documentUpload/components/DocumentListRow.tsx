// React
import type { Dispatch, SetStateAction } from "react";

// Third-party libraries
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import DownloadIcon from "@mui/icons-material/Download";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";
import RefreshIcon from "@mui/icons-material/Refresh";
import UploadIcon from "@mui/icons-material/Upload";
import VisibilityIcon from "@mui/icons-material/Visibility";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Button,
  Chip,
  IconButton,
  Stack,
  Tooltip,
  Box,
  Typography,
} from "@mui/material";
import dayjs from "dayjs";

// Types
import type { EmployeeDocument } from "@/types/employees";

interface DocumentDialog {
  isOpen: boolean;
  data: EmployeeDocument | null;
}

const formatDate = (date: string | null) =>
  date ? dayjs(date).format("D MMMM YYYY") : "-";

const REQUIRED_DOCUMENTS = [
  "PAN_CARD",
  "AADHAAR_CARD",
  "PHOTO",
  "BANK_DOCUMENT",
];

const formatName = (value: string) =>
  value
    .replaceAll("_", " ")
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase());

interface DocumentListRowProps {
  type: string;
  documents: EmployeeDocument[];
  expanded: string | false;
  setExpanded: Dispatch<SetStateAction<string | false>>;
  setSelectedDocumentType: Dispatch<SetStateAction<string | null>>;
  setDocumentDialog: Dispatch<SetStateAction<DocumentDialog>>;
  setDeleteAnchorEl: Dispatch<SetStateAction<HTMLElement | null>>;
  setDocumentToDelete: Dispatch<SetStateAction<number | null>>;
}

const DocumentListRow = ({
  documents,
  setExpanded,
  expanded,
  type,
  setSelectedDocumentType,
  setDocumentDialog,
  setDeleteAnchorEl,
  setDocumentToDelete,
}: DocumentListRowProps) => {
  const uploadedDocument = documents.find(
    (document) => document.documentType === type,
  );
  return (
    <Accordion
      key={type}
      disableGutters
      elevation={0}
      expanded={Boolean(uploadedDocument && expanded === type)}
      onChange={
        uploadedDocument
          ? (_, isExpanded) => setExpanded(isExpanded ? type : false)
          : undefined
      }
      sx={{
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 2,
        mb: 1,
        "&:before": {
          display: "none",
        },
      }}
    >
      <AccordionSummary
        expandIcon={uploadedDocument ? <ExpandMoreIcon /> : undefined}
      >
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          width="100%"
          pr={2}
        >
          <Stack direction="row" spacing={2} alignItems="center">
            {uploadedDocument ? (
              <CheckCircleIcon color="success" />
            ) : (
              <RadioButtonUncheckedIcon color="disabled" />
            )}
            <Typography fontWeight={500}>{formatName(type)}</Typography>
            {REQUIRED_DOCUMENTS.includes(type) && (
              <Chip size="small" color="warning" label="Required" />
            )}
          </Stack>
          <Stack direction="row" spacing={0.5} alignItems="center">
            {uploadedDocument ? (
              <>
                <Tooltip title="View document">
                  <IconButton
                    size="small"
                    component="a"
                    href={uploadedDocument.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(event) => event.stopPropagation()}
                  >
                    <VisibilityIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Download document">
                  <IconButton
                    size="small"
                    component="a"
                    href={uploadedDocument.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(event) => event.stopPropagation()}
                  >
                    <DownloadIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Re-Upload document">
                  <IconButton
                    size="small"
                    component="div"
                    onClick={(event) => {
                      event.stopPropagation();
                      setSelectedDocumentType(type);
                      setDocumentDialog({
                        data: uploadedDocument,
                        isOpen: true,
                      });
                    }}
                  >
                    <RefreshIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Delete Document">
                  <IconButton
                    size="small"
                    color="error"
                    component="div"
                    onClick={(event) => {
                      event.stopPropagation();
                      setDeleteAnchorEl(event.currentTarget);
                      setDocumentToDelete(uploadedDocument.id);
                    }}
                  >
                    <DeleteOutlineIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
              </>
            ) : (
              <Button
                size="small"
                variant="contained"
                component="div"
                startIcon={<UploadIcon />}
                onClick={(event) => {
                  event.stopPropagation();
                  setSelectedDocumentType(type);
                  setDocumentDialog({
                    data: null,
                    isOpen: true,
                  });
                }}
              >
                Upload
              </Button>
            )}
          </Stack>
        </Stack>
      </AccordionSummary>
      {uploadedDocument && (
        <AccordionDetails>
          <Stack spacing={1}>
            <AccordionDetails>
              <Box
                display="grid"
                gridTemplateColumns={{ xs: "1fr", sm: "1fr 1fr" }}
                gap={2}
              >
                <Typography>
                  <strong>Document Number:</strong>{" "}
                  {uploadedDocument.documentNumber ?? "-"}
                </Typography>
                <Typography>
                  <strong>Issued Country:</strong>{" "}
                  {uploadedDocument.issuedCountry ?? "-"}
                </Typography>
                <Typography>
                  <strong>Issued Date:</strong>{" "}
                  {formatDate(uploadedDocument.issuedDate)}
                </Typography>
                <Typography>
                  <strong>Expiry Date:</strong>{" "}
                  {formatDate(uploadedDocument.expiryDate)}
                </Typography>
              </Box>
            </AccordionDetails>
          </Stack>
        </AccordionDetails>
      )}
    </Accordion>
  );
};

export default DocumentListRow;
