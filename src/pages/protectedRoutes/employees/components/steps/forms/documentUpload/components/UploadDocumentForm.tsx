// Third-party libraries
import { Box, Stack } from "@mui/material";
import dayjs from "dayjs";
import { Formik, type FormikHelpers } from "formik";
import * as Yup from "yup";

// Components
import { FormField, Input } from "@/components";
import FormLayout from "@/components/FormLayout";

// Local
import { getDocumentConfig } from "../documentConfig";
import UploadFile from "./UploadFile";

// Types
import type {
  EmployeeDocument,
  UploadDocumentFormValues,
} from "@/types/employees";

interface UploadDocumentFormProps {
  open: boolean;
  onClose: () => void;
  employeeId: number;
  documentType: string;
  documentName: string;
  onSubmit: (
    values: UploadDocumentFormValues,
    helpers: FormikHelpers<UploadDocumentFormValues>,
  ) => void;
  loading?: boolean;
  documentData: EmployeeDocument | null;
}

const UploadDocumentForm = ({
  open,
  documentData,
  onClose,
  documentType,
  documentName,
  onSubmit,
  loading = false,
}: UploadDocumentFormProps) => {
  const formId = "upload-document-form";
  const config = getDocumentConfig(documentType);
  const validationSchema = Yup.object({
    documentName: config.editableDocumentName
      ? Yup.string().required("Document name is required")
      : Yup.string(),
    documentNumber: config.showNumber
      ? Yup.string().required(`${config.numberLabel} is required`)
      : Yup.string(),
    issuedCountry: config.showIssuedCountry
      ? Yup.string().required("Issued country is required")
      : Yup.string(),
    issuedDate: config.showIssuedDate
      ? Yup.string().required("Issued date is required")
      : Yup.string(),
    expiryDate: config.showExpiryDate
      ? Yup.string().required("Expiry date is required")
      : Yup.string(),
    file: Yup.mixed<File>().required("Please select a file"),
  });

  const initialValues: UploadDocumentFormValues = {
    id: null,
    employeeId: null,
    documentType: "",
    documentName: "",
    documentNumber: "",
    issuedCountry: null,
    issuedDate: "",
    expiryDate: "",
    file: null,
    downloadUrl: "",
    createdDate: "",
    updatedDate: null,
  };

  return (
    <Formik<UploadDocumentFormValues>
      enableReinitialize
      initialValues={
        documentData
          ? {
              ...documentData,
              documentName: documentData.documentName?.trim() || documentName,
              file: documentData.file,
              issuedCountry: documentData.issuedCountry ?? "",
              issuedDate: documentData.issuedDate
                ? dayjs(documentData.issuedDate).format("YYYY-MM-DD")
                : "",
              expiryDate: documentData.expiryDate
                ? dayjs(documentData.expiryDate).format("YYYY-MM-DD")
                : "",
            }
          : {
              ...initialValues,
              documentName,
            }
      }
      validationSchema={validationSchema}
      onSubmit={onSubmit}
    >
      {({
        handleSubmit,
        dirty,
        isSubmitting,
        isValid,
        values,
        setFieldValue,
      }) => (
        <FormLayout
          open={open}
          title={`Upload ${documentName}`}
          onClose={onClose}
          submitText="Upload"
          formId={formId}
          loading={loading || isSubmitting}
          disableSubmit={!dirty || !isValid}
        >
          <Box component="form" id={formId} onSubmit={handleSubmit}>
            <Stack spacing={2}>
              <FormField name="documentType" label="Document Type">
                <Input
                  name="documentType"
                  value={documentType
                    .replaceAll("_", " ")
                    .toLowerCase()
                    .replace(/\b\w/g, (c) => c.toUpperCase())}
                  disabled
                />
              </FormField>
              <FormField
                name="documentName"
                label="Document Name"
                required={config.editableDocumentName}
              >
                <Input
                  name="documentName"
                  disabled={!config.editableDocumentName}
                  placeholder={
                    config.editableDocumentName
                      ? "Enter document name"
                      : undefined
                  }
                />
              </FormField>
              {config.showNumber && (
                <FormField
                  name="documentNumber"
                  label={config.numberLabel}
                  required
                >
                  <Input
                    name="documentNumber"
                    placeholder={`Enter ${config.numberLabel.toLowerCase()}`}
                  />
                </FormField>
              )}
              {config.showIssuedCountry && (
                <FormField name="issuedCountry" label="Issued Country" required>
                  <Input
                    name="issuedCountry"
                    placeholder="Enter issued country"
                  />
                </FormField>
              )}
              {(config.showIssuedDate || config.showExpiryDate) && (
                <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                  {config.showIssuedDate && (
                    <FormField name="issuedDate" label="Issued Date" required>
                      <Input
                        name="issuedDate"
                        type="date"
                        slotProps={{
                          inputLabel: {
                            shrink: true,
                          },
                        }}
                      />
                    </FormField>
                  )}
                  {config.showExpiryDate && (
                    <FormField name="expiryDate" label="Expiry Date" required>
                      <Input
                        name="expiryDate"
                        type="date"
                        slotProps={{
                          inputLabel: {
                            shrink: true,
                          },
                        }}
                      />
                    </FormField>
                  )}
                </Stack>
              )}
              <FormField name="file" label="Document" required>
                <UploadFile
                  value={values.file}
                  onChange={(file) => setFieldValue("file", file)}
                  accept={{
                    "application/pdf": [".pdf"],
                    "image/jpeg": [".jpg", ".jpeg"],
                    "image/png": [".png"],
                  }}
                  displayName={values.documentName}
                  helperText="PDF, JPG or PNG up to 10 MB"
                />
              </FormField>
            </Stack>
          </Box>
        </FormLayout>
      )}
    </Formik>
  );
};

export default UploadDocumentForm;
