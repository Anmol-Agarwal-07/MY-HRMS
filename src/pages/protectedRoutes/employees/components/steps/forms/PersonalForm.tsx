import { FormField, Input, Loader } from "@/components";
import * as Yup from "yup";
import { Box, Button, Typography } from "@mui/material";
import { Formik, type FormikProps } from "formik";
import { useMemo, useRef } from "react";
import type { Employee, EmployeePayload } from "@/types/employees";
import { useAddEmployee } from "@/hooks/employees/useAddEmployee";
import { useUpdateEmployee } from "@/hooks/employees/useUpdateEmployee";
import { useNavigate, useParams } from "react-router-dom";
import { useGetEmployeeById } from "@/hooks/employees/useGetEmployeeById";
import type { StepCommonProps } from "@/types/steps";
import { COLORS } from "@/themes";

export interface PersonalFormValues {
  id?: number;
  employeeCode: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
}

const defaultValues: PersonalFormValues = {
  employeeCode: "",
  firstName: "",
  lastName: "",
  email: "",
  phoneNumber: "",
};

const validationSchema = Yup.object({
  employeeCode: Yup.string().required("Employee code is required"),
  firstName: Yup.string().required("First name is required"),
  lastName: Yup.string().required("Last name is required"),
  phoneNumber: Yup.string()
    .matches(/^[0-9]{10}$/, "Enter valid 10 digit phone")
    .required("Phone is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
});

const mapEmployeeToFormValues = (
  employee?: Employee | null,
): PersonalFormValues => ({
  id: employee?.id,
  employeeCode: employee?.employeeCode || "",
  firstName: employee?.firstName || "",
  lastName: employee?.lastName || "",
  email: employee?.email || "",
  phoneNumber: employee?.phoneNumber || "",
});

const PersonalForm = ({ onNext, isLastStep }: StepCommonProps) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const employeeId = id ? Number(id) : undefined;
  const isEdit = !!employeeId;
  const { data: employee, isLoading } = useGetEmployeeById(employeeId);
  const { mutate: createEmployee, isPending: isCreating } = useAddEmployee();
  const { mutate: updateEmployeeFn, isPending: isUpdating } =
    useUpdateEmployee();
  const formRef = useRef<FormikProps<PersonalFormValues>>(null);
  const initialValues = useMemo(() => {
    return employee ? mapEmployeeToFormValues(employee) : defaultValues;
  }, [employee]);

  const handleSubmitForm = async (
    values: PersonalFormValues,
    { setSubmitting }: { setSubmitting: (v: boolean) => void },
  ) => {
    const form = formRef.current;
    setSubmitting(true);
    const onSuccess = () => {
      setSubmitting(false);
      if (!isLastStep && onNext) onNext();
    };
    if (!form?.dirty) {
      onSuccess();
      return;
    }
    const payload: EmployeePayload = {
      ...(isEdit && employee
        ? { ...employee }
        : {
            reportingManagerId: null,
            officeLocationId: null,
            departmentTypeId: null,
            designationTypeId: null,
            joiningDate: null,
          }),
      employeeCode: values.employeeCode.trim(),
      firstName: values.firstName.trim(),
      lastName: values.lastName.trim(),
      email: values.email.trim(),
      phoneNumber: values.phoneNumber,
    };
    if (isEdit) {
      updateEmployeeFn(payload, { onSuccess });
    } else {
      createEmployee(payload, {
        onSuccess: (data) => {
          setSubmitting(false);
          const newId = data?.id;
          if (!newId) return;
          navigate(`/employees/${newId}`);
          if (!isLastStep && onNext) onNext();
        },
      });
    }
  };

  if (isLoading)
    return (
      <Box width="100%" height="100%">
        <Loader />
      </Box>
    );

  return (
    <Formik<PersonalFormValues>
      initialValues={initialValues}
      enableReinitialize
      validationSchema={validationSchema}
      onSubmit={handleSubmitForm}
      innerRef={formRef}
    >
      {({ handleSubmit, isValid, isSubmitting }) => (
        <Box component="form" onSubmit={handleSubmit}>
          <Typography fontSize="18px" fontWeight={700} mb={2}>
            Personal Details
          </Typography>
          <Box
            sx={{
              p: 3,
              mb: 3,
              borderRadius: "12px",
              border: "1px solid",
              borderColor: "grey.200",
              backgroundColor: COLORS.BACKGROUND.HEADER,
            }}
          >
            <Box
              display="grid"
              gridTemplateColumns="repeat(2, 1fr)"
              gap={2}
              width="100%"
            >
              <FormField name="employeeCode" label="Employee Code" required>
                <Input name="employeeCode" />
              </FormField>
              <FormField name="firstName" label="First Name" required>
                <Input name="firstName" />
              </FormField>
              <FormField name="lastName" label="Last Name" required>
                <Input name="lastName" />
              </FormField>
              <FormField name="phoneNumber" label="Phone" required>
                <Input name="phoneNumber" />
              </FormField>
              <FormField name="email" label="Email" required>
                <Input name="email" />
              </FormField>
            </Box>
          </Box>
          <Box display="flex" justifyContent="flex-end" mt={4}>
            <Button
              type="submit"
              disabled={!isValid || isSubmitting || isCreating || isUpdating}
            >
              {isLastStep ? "Finish" : "Next"}
            </Button>
          </Box>
        </Box>
      )}
    </Formik>
  );
};

export default PersonalForm;
