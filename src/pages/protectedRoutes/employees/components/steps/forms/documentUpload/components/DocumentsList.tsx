// React
import { useMemo, useState } from "react";

// Third-party libraries
import {
  Box,
  Button,
  Collapse,
  LinearProgress,
  Popover,
  Stack,
  Typography,
} from "@mui/material";
import type { FormikHelpers } from "formik";

// Hooks
import { useDeleteEmployeeDocument } from "@/hooks/employees/useDeleteEmployeeDocument";
import { useSaveEmployeeDocument } from "@/hooks/employees/useSaveEmployeeDocument";

// Components
import DocumentListRow from "./DocumentListRow";
import UploadDocumentForm from "./UploadDocumentForm";

// Types
import type {
  EmployeeDocument,
  UploadDocumentFormValues,
} from "@/types/employees";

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

interface DocumentsListProps {
  employeeId: number;
  documentTypes: string[];
  documents: EmployeeDocument[];
}

interface DocumentDialog {
  isOpen: boolean;
  data: EmployeeDocument | null;
}

export default function DocumentsList({
  employeeId,
  documentTypes,
  documents,
}: DocumentsListProps) {
  const [expanded, setExpanded] = useState<string | false>(false);
  const [documentDialog, setDocumentDialog] = useState<DocumentDialog>({
    isOpen: false,
    data: null,
  });
  const [showOptional, setShowOptional] = useState(false);
  const [selectedDocumentType, setSelectedDocumentType] = useState<
    string | null
  >(null);
  const [deleteAnchorEl, setDeleteAnchorEl] = useState<HTMLElement | null>(
    null,
  );
  const [documentToDelete, setDocumentToDelete] = useState<number | null>(null);
  const requiredDocs = useMemo(
    () =>
      documentTypes.filter((documentType) =>
        REQUIRED_DOCUMENTS.includes(documentType),
      ),
    [documentTypes],
  );
  const optionalDocs = useMemo(
    () =>
      documentTypes.filter(
        (documentType) => !REQUIRED_DOCUMENTS.includes(documentType),
      ),
    [documentTypes],
  );
  const uploadedRequired = requiredDocs.filter((documentType) =>
    documents.some((document) => document.documentType === documentType),
  ).length;
  const progress =
    requiredDocs.length === 0
      ? 0
      : (uploadedRequired / requiredDocs.length) * 100;
  const selectedDocumentName = useMemo(() => {
    if (!selectedDocumentType) return "";
    return formatName(selectedDocumentType);
  }, [selectedDocumentType]);
  const { mutate: saveEmployeeDocument, isPending } = useSaveEmployeeDocument();
  const { mutate: deleteEmployeeDocument, isPending: isDeleting } =
    useDeleteEmployeeDocument();

  const handleUpload = (
    values: UploadDocumentFormValues,
    helpers: FormikHelpers<UploadDocumentFormValues>,
  ) => {
    saveEmployeeDocument(
      {
        ...(values?.id && { id: values.id }),
        employeeId,
        documentType: selectedDocumentType!,
        documentName: values.documentName,
        documentNumber: values.documentNumber,
        issuedCountry: values.issuedCountry || null,
        issuedDate: values.issuedDate || null,
        expiryDate: values.expiryDate || null,
        file: values.file instanceof File ? values.file : null,
      },
      {
        onSuccess: () => {
          helpers.setSubmitting(false);
          helpers.resetForm();
          setDocumentDialog({ data: null, isOpen: false });
          setSelectedDocumentType(null);
        },
        onError: () => {
          helpers.setSubmitting(false);
        },
      },
    );
  };

  const handleDeleteDoc = (documentId: number) => {
    deleteEmployeeDocument(
      {
        documentId,
        employeeId,
      },
      {
        onSuccess: () => {
          setExpanded(false);
          setDocumentDialog({
            data: null,
            isOpen: false,
          });
        },
      },
    );
  };

  return (
    <>
      <Box>
        <Typography variant="h6" mb={2}>
          Employee Documents
        </Typography>
        <Typography mb={1}>
          {uploadedRequired} / {requiredDocs.length} required documents uploaded
        </Typography>
        <LinearProgress
          variant="determinate"
          value={progress}
          sx={{
            mb: 3,
            height: 10,
            borderRadius: 5,
          }}
        />
        <Typography fontWeight={700} mb={2}>
          Required Documents
        </Typography>
        {requiredDocs.map((type: string) => (
          <DocumentListRow
            documents={documents}
            setExpanded={setExpanded}
            expanded={expanded}
            type={type}
            setSelectedDocumentType={setSelectedDocumentType}
            setDocumentDialog={setDocumentDialog}
            setDeleteAnchorEl={setDeleteAnchorEl}
            setDocumentToDelete={setDocumentToDelete}
          />
        ))}
        <Button
          sx={{ mt: 2, mb: 2 }}
          onClick={() => setShowOptional((previous) => !previous)}
        >
          {showOptional ? "Hide" : "Show"} Optional Documents (
          {optionalDocs.length})
        </Button>
        <Collapse in={showOptional}>
          {optionalDocs.map((type: string) => (
            <DocumentListRow
              documents={documents}
              setExpanded={setExpanded}
              expanded={expanded}
              type={type}
              setSelectedDocumentType={setSelectedDocumentType}
              setDocumentDialog={setDocumentDialog}
              setDeleteAnchorEl={setDeleteAnchorEl}
              setDocumentToDelete={setDocumentToDelete}
            />
          ))}
        </Collapse>
      </Box>
      <UploadDocumentForm
        open={documentDialog.isOpen}
        documentData={documentDialog.data}
        onClose={() => {
          setSelectedDocumentType(null);
          setDocumentDialog({ data: null, isOpen: false });
        }}
        employeeId={employeeId}
        documentType={selectedDocumentType ?? ""}
        documentName={selectedDocumentName}
        onSubmit={handleUpload}
        loading={isPending}
      />
      <Popover
        open={Boolean(deleteAnchorEl)}
        anchorEl={deleteAnchorEl}
        onClose={() => {
          setDeleteAnchorEl(null);
          setDocumentToDelete(null);
        }}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
      >
        <Box p={2} minWidth={220}>
          <Typography variant="body2" mb={2}>
            Delete this document?
          </Typography>
          <Stack direction="row" spacing={1} justifyContent="flex-end">
            <Button
              size="small"
              variant="text"
              onClick={() => {
                setDeleteAnchorEl(null);
                setDocumentToDelete(null);
              }}
            >
              Cancel
            </Button>
            <Button
              size="small"
              color="error"
              disabled={isDeleting}
              onClick={() => {
                if (documentToDelete) {
                  handleDeleteDoc(documentToDelete);
                }
                setDeleteAnchorEl(null);
                setDocumentToDelete(null);
              }}
            >
              Delete
            </Button>
          </Stack>
        </Box>
      </Popover>
    </>
  );
}
