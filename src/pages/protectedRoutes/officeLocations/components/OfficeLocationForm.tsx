import { FormField, Input } from "@/components";
import FormLayout from "@/components/FormLayout";
import * as Yup from "yup";
import { Box, Stack, Switch, FormControlLabel } from "@mui/material";
import { Formik, type FormikProps } from "formik";
import { useRef } from "react";
import type { OfficeLocation } from "@/types/officeLocations";
import { useAddOfficeLocation } from "@/hooks/officeLocation/useAddOfficeLocation";
import { useUpdateOfficeLocation } from "@/hooks/officeLocation/useUpdateOfficeLocation";
import MapPicker from "@/components/MapPicker";

interface OfficeLocationFormValues {
  id?: number;
  locationName: string;
  address: string;
  latitude: number;
  longitude: number;
  allowedRadiusMeters: number;
  isActive: boolean;
}

interface Props {
  open: boolean;
  onClose: () => void;
  officeLocation?: OfficeLocation | null;
}

const defaultValues: OfficeLocationFormValues = {
  locationName: "",
  address: "",
  latitude: 0,
  longitude: 0,
  allowedRadiusMeters: 100,
  isActive: true,
};

const mapToForm = (data?: OfficeLocation | null): OfficeLocationFormValues => ({
  id: data?.id,
  locationName: data?.locationName || "",
  address: data?.address || "",
  latitude: data?.latitude || 0,
  longitude: data?.longitude || 0,
  allowedRadiusMeters: data?.allowedRadiusMeters || 100,
  isActive: data?.isActive ?? true,
});

const validationSchema = Yup.object({
  locationName: Yup.string().required("Location name is required"),
  address: Yup.string().required("Please select a location"),
  latitude: Yup.number().required(),
  longitude: Yup.number().required(),
  allowedRadiusMeters: Yup.number()
    .min(1, "Radius must be greater than 0")
    .required("Radius is required"),
});

const OfficeLocationForm = ({ open, onClose, officeLocation }: Props) => {
  const isEdit = Boolean(officeLocation?.id);

  const formRef = useRef<FormikProps<OfficeLocationFormValues>>(null);
  const formId = `office-location-form-${officeLocation?.id || "new"}`;

  const { mutate: createLocation, isPending: creating } =
    useAddOfficeLocation();
  const { mutate: updateLocation, isPending: updating } =
    useUpdateOfficeLocation();

  const initialValues = officeLocation
    ? mapToForm(officeLocation)
    : defaultValues;

  const handleSubmitForm = (values: OfficeLocationFormValues) => {
    if (values.id) {
      updateLocation(values, { onSuccess: onClose });
    } else {
      createLocation(values, { onSuccess: onClose });
    }
  };

  return (
    <Formik
      initialValues={initialValues}
      enableReinitialize
      validationSchema={validationSchema}
      innerRef={formRef}
      onSubmit={(values, { setSubmitting }) => {
        handleSubmitForm(values);
        setSubmitting(false);
      }}
      validateOnMount
    >
      {({
        handleSubmit,
        setFieldValue,
        values,
        dirty,
        isValid,
        isSubmitting,
      }) => (
        <FormLayout
          open={open}
          title={isEdit ? "Edit Location" : "Create Location"}
          onClose={onClose}
          submitText={isEdit ? "Update" : "Save"}
          disableSubmit={
            !dirty || !isValid || isSubmitting || creating || updating
          }
          loading={isSubmitting || creating || updating}
          formId={formId}
        >
          <Box component="form" id={formId} onSubmit={handleSubmit}>
            <Stack spacing={2}>
              <FormField name="locationName" label="Location Name" required>
                <Input name="locationName" />
              </FormField>
              <MapPicker
                value={{
                  lat: values.latitude,
                  lng: values.longitude,
                  address: values.address,
                }}
                onChange={({ lat, lng, address }) => {
                  setFieldValue("latitude", lat);
                  setFieldValue("longitude", lng);
                  setFieldValue("address", address);
                }}
              />
              <FormField
                name="allowedRadiusMeters"
                label="Allowed Radius (meters)"
                required
              >
                <Input name="allowedRadiusMeters" type="number" />
              </FormField>
              {isEdit && (
                <FormControlLabel
                  control={
                    <Switch
                      checked={values.isActive}
                      onChange={(e) =>
                        setFieldValue("isActive", e.target.checked)
                      }
                    />
                  }
                  label="Active"
                />
              )}
            </Stack>
          </Box>
        </FormLayout>
      )}
    </Formik>
  );
};

export default OfficeLocationForm;
