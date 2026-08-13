import * as Yup from "yup";

export const SUCCESS_MESSAGES = {
  CHANGE_PASSWORD_SUCCESS: "Password changed successfully",
  LOGIN_SUCCESS: "Login Successful",
  LOGOUT_SUCCESS: "Logout successful",
  RESET_PASSWORD_SUCCESS: "Password reset successful",
  ADD_ROLE_SUCCESS: "Role added successfully",
  UPDATE_ROLE_SUCCESS: "Role updated successfully",
  DELETE_ROLE_SUCCESS: "Role deleted successfully",
  ADD_USER_SUCCESS: "User added successfully",
  UPDATE_USER_SUCCESS: "User updated successfully",
  DELETE_USER_SUCCESS: "User deleted successfully",
  ADD_EMPLOYEE_SUCCESS: "Employee added successfully",
  UPDATE_EMPLOYEE_SUCCESS: "Employee updated successfully",
  DELETE_EMPLOYEE_SUCCESS: "Employee deleted successfully",
  ADD_DEPARTMENT_SUCCESS: "Department added successfully",
  UPDATE_DEPARTMENT_SUCCESS: "Department updated successfully",
  DELETE_DEPARTMENT_SUCCESS: "Department deleted successfully",
  ADD_DESIGNATION_SUCCESS: "Designation added successfully",
  UPDATE_DESIGNATION_SUCCESS: "Designation updated successfully",
  DELETE_DESIGNATION_SUCCESS: "Designation deleted successfully",
  ADD_OFFICE_LOCATION_SUCCESS: "Office location added successfully",
  UPDATE_OFFICE_LOCATION_SUCCESS: "Office location updated successfully",
  DELETE_OFFICE_LOCATION_SUCCESS: "Office location deleted successfully",
  ADD_EMPLOYEE_EMERGENCY_CONTACTS_SUCCESS:
    "Employee emergency contacts added successfully",
  UPDATE_EMPLOYEE_EMERGENCY_CONTACTS_SUCCESS:
    "Employee emergency contacts updated successfully",
  ADD_EMPLOYEE_IDENTITY_BANK_SUCCESS:
    "Employee identity and bank details added successfully",
  UPDATE_EMPLOYEE_IDENTITY_BANK_SUCCESS:
    "Employee identity and bank details updated successfully",
  ADD_EMPLOYEE_DOCUMENT_SUCCESS: "Document added successfully",
  UPDATE_EMPLOYEE_DOCUMENT_SUCCESS: "Document updated successfully",
  DELETE_EMPLOYEE_DOCUMENT_SUCCESS: "Document deleted successfully",
  ADD_COMPANY_PROFILE_SUCCESS: "Company profile added successfully",
  UPDATE_COMPANY_PROFILE_SUCCESS: "Company profile updated successfully",
  ADD_BRANCH_SUCCESS: "Branch added successfully",
  UPDATE_BRANCH_SUCCESS: "Branch updated successfully",
  DELETE_BRANCH_SUCCESS: "Branch deleted successfully",
  ADD_BUSINESS_UNIT_SUCCESS: "Business unit added successfully",
  UPDATE_BUSINESS_UNIT_SUCCESS: "Business unit updated successfully",
  DELETE_BUSINESS_UNIT_SUCCESS: "Business unit deleted successfully",
  ADD_COST_CENTER_SUCCESS: "Cost center added successfully",
  UPDATE_COST_CENTER_SUCCESS: "Cost center updated successfully",
  DELETE_COST_CENTER_SUCCESS: "Cost center deleted successfully",
  SAVE_CONFIGURATION_SUCCESS: "Configuration saved successfully",
};

export const ERROR_MESSAGES = {
  USER_FETCH_FAILURE: "Unable to fetch user",
  CHANGE_PASSWORD_FAILURE: "Unable to change password",
  LOGIN_FAILURE: "Login failed",
  LOGOUT_FAILURE: "Logout unsuccessful",
  RESET_PASSWORD_FAILURE: "Password reset unsuccessful",
  FORGOT_PASSWORD_FAILURE: "Password reset failed",
  ADD_ROLE_FAILURE: "Failed to add role",
  UPDATE_ROLE_FAILURE: "Failed to update role",
  DELETE_ROLE_FAILURE: "Failed to delete role",
  ADD_USER_FAILURE: "Failed to add user",
  UPDATE_USER_FAILURE: "Failed to update user",
  DELETE_USER_FAILURE: "Failed to delete user",
  ADD_EMPLOYEE_FAILURE: "Failed to add employee",
  UPDATE_EMPLOYEE_FAILURE: "Failed to update employee",
  DELETE_EMPLOYEE_FAILURE: "Failed to delete employee",
  ADD_DEPARTMENT_FAILURE: "Failed to add department",
  UPDATE_DEPARTMENT_FAILURE: "Failed to update department",
  DELETE_DEPARTMENT_FAILURE: "Failed to delete department",
  ADD_DESIGNATION_FAILURE: "Failed to add designation",
  UPDATE_DESIGNATION_FAILURE: "Failed to update designation",
  DELETE_DESIGNATION_FAILURE: "Failed to delete designation",
  ADD_OFFICE_LOCATION_FAILURE: "Failed to add office location",
  UPDATE_OFFICE_LOCATION_FAILURE: "Failed to update office location",
  DELETE_OFFICE_LOCATION_FAILURE: "Failed to delete office location",
  ADD_EMPLOYEE_EMERGENCY_CONTACTS_FAILURE:
    "Failed to add employee emergency contacts",
  UPDATE_EMPLOYEE_EMERGENCY_CONTACTS_FAILURE:
    "Failed to update employee emergency contacts",
  ADD_UPDATE_USER_ROLE_FAILURE: "Failed to save user role",
  ADD_EMPLOYEE_IDENTITY_BANK_FAILURE:
    "Failed to add bank identity and bank details",
  UPDATE_EMPLOYEE_IDENTITY_BANK_FAILURE:
    "Failed to update bank identity and bank details",
  ADD_EMPLOYEE_DOCUMENT_FAILURE: "Failed to add document",
  UPDATE_EMPLOYEE_DOCUMENT_FAILURE: "Failed to update document",
  DELETE_EMPLOYEE_DOCUMENT_FAILURE: "Failed to delete document",
  ADD_COMPANY_PROFILE_FAILURE: "Failed to add company profile",
  UPDATE_COMPANY_PROFILE_FAILURE: "Failed to update company profile",
  ADD_BRANCH_FAILURE: "Failed to add branch",
  UPDATE_BRANCH_FAILURE: "Failed to update branch",
  DELETE_BRANCH_FAILURE: "Failed to delete branch",
  ADD_BUSINESS_UNIT_FAILURE: "Failed to add business unit",
  UPDATE_BUSINESS_UNIT_FAILURE: "Failed to update business unit",
  DELETE_BUSINESS_UNIT_FAILURE: "Failed to delete business unit",
  ADD_COST_CENTER_FAILURE: "Failed to add cost center",
  UPDATE_COST_CENTER_FAILURE: "Failed to update cost center",
  DELETE_COST_CENTER_FAILURE: "Failed to delete cost center",
  SAVE_CONFIGURATION_FAILURE: "Failed to save configuration",
};

export const loginFormInitialValues = {
  email: "",
  password: "",
  rememberMe: false,
};

export const loginFormValidationSchema = Yup.object({
  email: Yup.string()
    .email("Enter a valid email")
    .required("Email is required"),
  password: Yup.string().required("Password is required"),
});

export const resetPasswordInitialValues = {
  createPassword: "",
  confirmPassword: "",
};

export const resetPasswordValidations = Yup.object({
  createPassword: Yup.string()
    .required("Password is required")
    .min(8, "Password must be at least 8 characters")
    .matches(/[a-z]/, "Must contain at least one lowercase letter")
    .matches(/[A-Z]/, "Must contain at least one uppercase letter")
    .matches(/\d/, "Must contain at least one number")
    .matches(/[@$!%*?&#]/, "Must contain at least one special character"),

  confirmPassword: Yup.string()
    .required("Confirm password is required")
    .oneOf([Yup.ref("createPassword")], "Passwords must match"),
});

export const forgotPasswordInitialValues = {
  email: "",
};

export const forgotPasswordValidation = Yup.object({
  email: Yup.string()
    .email("Enter a valid email")
    .required("Email is required"),
});
