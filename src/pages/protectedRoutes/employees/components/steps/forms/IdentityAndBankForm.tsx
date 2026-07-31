import { useMemo } from "react";
import { Formik } from "formik";
import * as Yup from "yup";
import { Box, Button, Typography } from "@mui/material";
import { useParams } from "react-router-dom";

import { FormField, Input, Loader } from "@/components";

import type { StepCommonProps } from "@/types/steps";
import type {
  EmployeeIdentityBank,
  EmployeeIdentityBankPayload,
} from "@/types/employees";

import { useGetEmployeeIdentityBank } from "@/hooks/employees/useGetEmployeeIdentityBank";
import { useSaveEmployeeIdentityBank } from "@/hooks/employees/useSaveEmployeeIdentityBank";
import { COLORS } from "@/themes";

export interface IdentityBankFormValues {
  panNumber: string;
  aadhaarNumber: string;
  uanNumber: string;
  pfNumber: string;
  esiNumber: string;
  passportNumber: string;
  passportExpiryDate: string;
  bankName: string;
  bankBranchName: string;
  bankAccountHolderName: string;
  bankAccountNumber: string;
  ifscCode: string;
  accountType: string;
}

const defaultValues: IdentityBankFormValues = {
  panNumber: "",
  aadhaarNumber: "",
  uanNumber: "",
  pfNumber: "",
  esiNumber: "",
  passportNumber: "",
  passportExpiryDate: "",
  bankName: "",
  bankBranchName: "",
  bankAccountHolderName: "",
  bankAccountNumber: "",
  ifscCode: "",
  accountType: "",
};

const validationSchema = Yup.object({
  panNumber: Yup.string().required("PAN is required"),
  aadhaarNumber: Yup.string().required("Aadhaar is required"),
  uanNumber: Yup.string(),
  pfNumber: Yup.string(),
  esiNumber: Yup.string(),
  passportNumber: Yup.string(),
  passportExpiryDate: Yup.string(),
  bankName: Yup.string().required("Bank Name is required"),
  bankBranchName: Yup.string().required("Branch Name is required"),
  bankAccountHolderName: Yup.string().required(
    "Account Holder Name is required",
  ),
  bankAccountNumber: Yup.string().required("Account Number is required"),
  ifscCode: Yup.string().required("IFSC Code is required"),
  accountType: Yup.string().required("Account Type is required"),
});

const mapToForm = (data?: EmployeeIdentityBank): IdentityBankFormValues => {
  if (!data) return defaultValues;

  return {
    panNumber: data.panNumber ?? "",
    aadhaarNumber: data.aadhaarNumber ?? "",
    uanNumber: data.uanNumber ?? "",
    pfNumber: data.pfNumber ?? "",
    esiNumber: data.esiNumber ?? "",
    passportNumber: data.passportNumber ?? "",
    passportExpiryDate: data.passportExpiryDate
      ? data.passportExpiryDate.split("T")[0]
      : "",
    bankName: data.bankName ?? "",
    bankBranchName: data.bankBranchName ?? "",
    bankAccountHolderName: data.bankAccountHolderName ?? "",
    bankAccountNumber: data.bankAccountNumber ?? "",
    ifscCode: data.ifscCode ?? "",
    accountType: data.accountType ?? "",
  };
};

const IdentityAndBankForm = ({ onNext, isLastStep }: StepCommonProps) => {
  const { id } = useParams<{ id: string }>();
  const employeeId = Number(id);
  const { data, isLoading } = useGetEmployeeIdentityBank(employeeId);
  const { mutate: saveIdentityBank, isPending } = useSaveEmployeeIdentityBank();
  const initialValues = useMemo(() => mapToForm(data), [data]);
  const handleSubmit = (
    values: IdentityBankFormValues,
    { setSubmitting }: { setSubmitting: (value: boolean) => void },
  ) => {
    const payload: EmployeeIdentityBankPayload = {
      ...(data && { id: data.id }),
      employeeId,
      panNumber: values.panNumber,
      aadhaarNumber: values.aadhaarNumber,
      uanNumber: values.uanNumber,
      pfNumber: values.pfNumber,
      esiNumber: values.esiNumber,
      passportNumber: values.passportNumber,
      passportExpiryDate: values.passportExpiryDate || null,
      bankName: values.bankName,
      bankBranchName: values.bankBranchName,
      bankAccountHolderName: values.bankAccountHolderName,
      bankAccountNumber: values.bankAccountNumber,
      ifscCode: values.ifscCode,
      accountType: values.accountType,
    };

    saveIdentityBank(payload, {
      onSuccess: () => {
        setSubmitting(false);
        if (!isLastStep) {
          onNext?.();
        }
      },
    });
  };

  if (isLoading) return <Loader />;

  return (
    <Formik
      initialValues={initialValues}
      enableReinitialize
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
    >
      {({ handleSubmit, isSubmitting, isValid }) => (
        <Box component="form" onSubmit={handleSubmit}>
          <Typography fontSize={18} fontWeight={700} mb={2}>
            Identity & Bank Details
          </Typography>
          <Box
            sx={{
              p: 3,
              mb: 3,
              borderRadius: 2,
              border: "1px solid",
              borderColor: "grey.200",
              backgroundColor: COLORS.BACKGROUND.HEADER,
            }}
          >
            <Typography fontWeight={600} mb={2}>
              Identity Details
            </Typography>
            <Box display="grid" gridTemplateColumns="repeat(2,1fr)" gap={2}>
              <FormField name="panNumber" label="PAN Number" required>
                <Input name="panNumber" />
              </FormField>
              <FormField name="aadhaarNumber" label="Aadhaar Number" required>
                <Input name="aadhaarNumber" />
              </FormField>
              <FormField name="uanNumber" label="UAN Number">
                <Input name="uanNumber" />
              </FormField>
              <FormField name="pfNumber" label="PF Number">
                <Input name="pfNumber" />
              </FormField>
              <FormField name="esiNumber" label="ESI Number">
                <Input name="esiNumber" />
              </FormField>
              <FormField name="passportNumber" label="Passport Number">
                <Input name="passportNumber" />
              </FormField>
              <FormField name="passportExpiryDate" label="Passport Expiry">
                <Input
                  name="passportExpiryDate"
                  type="date"
                  slotProps={{ inputLabel: { shrink: true } }}
                />
              </FormField>
            </Box>
          </Box>
          <Box
            sx={{
              p: 3,
              mb: 3,
              borderRadius: 2,
              border: "1px solid",
              borderColor: "grey.200",
              backgroundColor: COLORS.BACKGROUND.HEADER,
            }}
          >
            <Typography fontWeight={600} mb={2}>
              Bank Details
            </Typography>
            <Box display="grid" gridTemplateColumns="repeat(2,1fr)" gap={2}>
              <FormField name="bankName" label="Bank Name" required>
                <Input name="bankName" />
              </FormField>
              <FormField name="bankBranchName" label="Branch Name" required>
                <Input name="bankBranchName" />
              </FormField>
              <FormField
                name="bankAccountHolderName"
                label="Account Holder Name"
                required
              >
                <Input name="bankAccountHolderName" />
              </FormField>
              <FormField
                name="bankAccountNumber"
                label="Account Number"
                required
              >
                <Input name="bankAccountNumber" />
              </FormField>
              <FormField name="ifscCode" label="IFSC Code" required>
                <Input name="ifscCode" />
              </FormField>
              <FormField name="accountType" label="Account Type" required>
                <Input name="accountType" />
              </FormField>
            </Box>
          </Box>
          <Box display="flex" justifyContent="flex-end">
            <Button
              type="submit"
              disabled={!isValid || isSubmitting || isPending}
            >
              {isLastStep ? "Finish" : "Next"}
            </Button>
          </Box>
        </Box>
      )}
    </Formik>
  );
};

export default IdentityAndBankForm;
