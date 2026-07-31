import { FormField, Input, Loader } from "@/components";
import * as Yup from "yup";
import { Box, Button, Typography } from "@mui/material";
import { Formik } from "formik";
import { useMemo } from "react";
import { useParams } from "react-router-dom";

import type { StepCommonProps } from "@/types/steps";
import type {
  EmployeeEmergencyContact,
  EmployeeEmergencyContactPayload,
} from "@/types/employees";

import { useGetEmployeeEmergencyContacts } from "@/hooks/employees/useGetEmployeeEmergencyContacts";
import { useAddEmployee } from "@/hooks/employees/useAddEmployee";
import { COLORS } from "@/themes";
// import { useGetEmployeeById } from "@/hooks/employees/useGetEmployeeById";

export interface EmergencyFormValues {
  primaryContactName: string;
  primaryRelationship: string;
  primaryPhoneNumber: string;
  primaryEmail: string;
  primaryAddress: string;

  secondaryContactName: string;
  secondaryRelationship: string;
  secondaryPhoneNumber: string;
  secondaryEmail: string;
  secondaryAddress: string;
}

const defaultValues: EmergencyFormValues = {
  primaryContactName: "",
  primaryRelationship: "",
  primaryPhoneNumber: "",
  primaryEmail: "",
  primaryAddress: "",

  secondaryContactName: "",
  secondaryRelationship: "",
  secondaryPhoneNumber: "",
  secondaryEmail: "",
  secondaryAddress: "",
};

const validationSchema = Yup.object({
  primaryContactName: Yup.string().required(),
  primaryRelationship: Yup.string().required(),
  primaryPhoneNumber: Yup.string().required(),
  primaryEmail: Yup.string().email().required(),
  primaryAddress: Yup.string().required(),

  secondaryContactName: Yup.string().required(),
  secondaryRelationship: Yup.string().required(),
  secondaryPhoneNumber: Yup.string().required(),
  secondaryEmail: Yup.string().email().required(),
  secondaryAddress: Yup.string().required(),
});

// map API → form
const mapToForm = (data?: EmployeeEmergencyContact): EmergencyFormValues => {
  if (!data) return defaultValues;

  return {
    primaryContactName: data.primaryContactName ?? "",
    primaryRelationship: data.primaryRelationship ?? "",
    primaryPhoneNumber: data.primaryPhoneNumber ?? "",
    primaryEmail: data.primaryEmail ?? "",
    primaryAddress: data.primaryAddress ?? "",

    secondaryContactName: data.secondaryContactName ?? "",
    secondaryRelationship: data.secondaryRelationship ?? "",
    secondaryPhoneNumber: data.secondaryPhoneNumber ?? "",
    secondaryEmail: data.secondaryEmail ?? "",
    secondaryAddress: data.secondaryAddress ?? "",
  };
};

const EmergencyContactsForm = ({ onNext, isLastStep }: StepCommonProps) => {
  const { id } = useParams<{ id: string }>();
  const employeeId = Number(id);

  const { data, isLoading } = useGetEmployeeEmergencyContacts(employeeId);
  //   const { data: employee } = useGetEmployeeById(employeeId);
  const { mutate: saveEmergencyContacts, isPending } = useAddEmployee();

  const initialValues = useMemo(() => mapToForm(data), [data]);

  const handleSubmit = (
    values: EmergencyFormValues,
    { setSubmitting }: { setSubmitting: (v: boolean) => void },
  ) => {
    const payload: EmployeeEmergencyContactPayload = {
      ...(data && { id: data.id }),
      employeeId,
      primaryContactName: values.primaryContactName,
      primaryRelationship: values.primaryRelationship,
      primaryPhoneNumber: values.primaryPhoneNumber,
      primaryEmail: values.primaryEmail,
      primaryAddress: values.primaryAddress,
      secondaryContactName: values.secondaryContactName,
      secondaryRelationship: values.secondaryRelationship,
      secondaryPhoneNumber: values.secondaryPhoneNumber,
      secondaryEmail: values.secondaryEmail,
      secondaryAddress: values.secondaryAddress,
    };

    saveEmergencyContacts(payload, {
      onSuccess: () => {
        setSubmitting(false);
        if (!isLastStep) onNext?.();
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
      {({ handleSubmit, isValid, isSubmitting }) => (
        <Box component="form" onSubmit={handleSubmit}>
          <Typography fontSize={18} fontWeight={700} mb={2}>
            Emergency Contacts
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
              Primary Contact
            </Typography>
            <Box display="grid" gridTemplateColumns="repeat(2, 1fr)" gap={2}>
              <FormField name="primaryContactName" label="Name" required>
                <Input name="primaryContactName" />
              </FormField>
              <FormField
                name="primaryRelationship"
                label="Relationship"
                required
              >
                <Input name="primaryRelationship" />
              </FormField>
              <FormField name="primaryPhoneNumber" label="Phone" required>
                <Input name="primaryPhoneNumber" />
              </FormField>
              <FormField name="primaryEmail" label="Email" required>
                <Input name="primaryEmail" />
              </FormField>
              <FormField name="primaryAddress" label="Address" required>
                <Input name="primaryAddress" />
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
              Secondary Contact
            </Typography>
            <Box display="grid" gridTemplateColumns="repeat(2, 1fr)" gap={2}>
              <FormField name="secondaryContactName" label="Name" required>
                <Input name="secondaryContactName" />
              </FormField>
              <FormField
                name="secondaryRelationship"
                label="Relationship"
                required
              >
                <Input name="secondaryRelationship" />
              </FormField>
              <FormField name="secondaryPhoneNumber" label="Phone" required>
                <Input name="secondaryPhoneNumber" />
              </FormField>
              <FormField name="secondaryEmail" label="Email" required>
                <Input name="secondaryEmail" />
              </FormField>
              <FormField name="secondaryAddress" label="Address" required>
                <Input name="secondaryAddress" />
              </FormField>
            </Box>
          </Box>
          <Box display="flex" justifyContent="flex-end" mt={4}>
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

export default EmergencyContactsForm;
