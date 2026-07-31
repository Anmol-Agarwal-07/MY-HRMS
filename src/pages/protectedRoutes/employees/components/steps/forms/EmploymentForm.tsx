import { Formik } from "formik";
import { Button, Box, Stack, MenuItem } from "@mui/material";
import { FormField, Input, Loader } from "@/components";
import { useParams } from "react-router-dom";
import { useMemo } from "react";
import { useGetEmployeeById } from "@/hooks/employees/useGetEmployeeById";
import type { Employee, EmployeePayload } from "@/types/employees";
import { useGetDesignations } from "@/hooks/designation/useGetDesignations";
import { useGetDepartments } from "@/hooks/departments/useGetDepartments";
import { useUpdateEmployee } from "@/hooks/employees/useUpdateEmployee";
import type { StepCommonProps } from "@/types/steps";

interface EmploymentFormValues {
  designationTypeId: string;
  departmentTypeId: string;
}

const defaultValues: EmploymentFormValues = {
  designationTypeId: "",
  departmentTypeId: "",
};

const mapEmployeeToEmploymentForm = (
  employee?: Employee | null,
): EmploymentFormValues => ({
  designationTypeId: employee?.designationTypeId
    ? String(employee.designationTypeId)
    : "",
  departmentTypeId: employee?.departmentTypeId
    ? String(employee.departmentTypeId)
    : "",
});

const EmploymentForm = ({ onNext, onBack, isLastStep }: StepCommonProps) => {
  const { id } = useParams<{ id: string }>();
  const employeeId = id ? Number(id) : undefined;
  const { mutate: updateEmployeeFn, isPending: isUpdating } =
    useUpdateEmployee();

  const { data: employee, isLoading } = useGetEmployeeById(employeeId);
  const { data: designationData, isLoading: designationLoading } =
    useGetDesignations();
  const designations = designationData || [];
  const { data: departmentData, isLoading: departmentLoading } =
    useGetDepartments();
  const departments = departmentData || [];

  const initialValues = useMemo(() => {
    return employee ? mapEmployeeToEmploymentForm(employee) : defaultValues;
  }, [employee]);

  const handleSubmitForm = (values: EmploymentFormValues) => {
    const payload: EmployeePayload = {
      ...employee,
      designationTypeId: Number(values.designationTypeId),
      departmentTypeId: Number(values.departmentTypeId),
    };

    const onSuccess = () => {
      if (!isLastStep && onNext) onNext();
    };

    updateEmployeeFn(payload, { onSuccess });
  };

  if (isLoading)
    return (
      <Box width="100%" height="100%">
        <Loader />
      </Box>
    );

  return (
    <Formik<EmploymentFormValues>
      initialValues={initialValues}
      enableReinitialize
      onSubmit={(values, { setSubmitting }) => {
        handleSubmitForm(values);
        setSubmitting(false);
      }}
    >
      {({ handleSubmit, isSubmitting }) => (
        <Box display="flex" flexDirection="column">
          <Stack spacing={2}>
            <FormField name="designationTypeId" label="Designation" required>
              <Input
                name="designationTypeId"
                select
                disabled={designationLoading}
              >
                {designationLoading ? (
                  <MenuItem value="">Loading...</MenuItem>
                ) : (
                  designations.map((item) => (
                    <MenuItem key={item.id} value={item.id}>
                      {item.name}
                    </MenuItem>
                  ))
                )}
              </Input>
            </FormField>
            <FormField name="departmentTypeId" label="Department" required>
              <Input
                name="departmentTypeId"
                select
                disabled={departmentLoading}
              >
                {departmentLoading ? (
                  <MenuItem value="">Loading...</MenuItem>
                ) : (
                  departments.map((item) => (
                    <MenuItem key={item.id} value={item.id}>
                      {item.name}
                    </MenuItem>
                  ))
                )}
              </Input>
            </FormField>
          </Stack>

          <Stack direction="row" spacing={2} justifyContent="flex-end" mt={4}>
            <Button onClick={onBack} variant="outlined">
              Back
            </Button>
            <Button
              onClick={() => handleSubmit()}
              disabled={isSubmitting || isUpdating}
            >
              {isLastStep ? "Finish" : "Next"}
            </Button>
          </Stack>
        </Box>
      )}
    </Formik>
  );
};

export default EmploymentForm;
