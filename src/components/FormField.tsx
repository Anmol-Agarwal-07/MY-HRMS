import { useField } from "formik";

interface FormFieldProps {
  name: string;
  label: string;
  children: React.ReactNode;
  required?: boolean;
}

const FormField = ({
  name,
  label,
  children,
  required = false,
}: FormFieldProps) => {
  const [, meta] = useField(name);
  const isError = meta.touched && Boolean(meta.error);

  return (
    <div className="flex flex-col gap-1 w-full">
      <label htmlFor={name} className="font-medium">
        {label}
        {required && <span className="text-red-500">*</span>}
      </label>
      {children}
      {isError && <span className="text-sm text-red-500">{meta.error}</span>}
    </div>
  );
};

export default FormField;
