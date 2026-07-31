import EmploymentForm from "./forms/EmploymentForm";
import PersonalForm from "./forms/PersonalForm";
import EmergencyForm from "./forms/EmergencyForm";
import IdentityAndBankForm from "./forms/IdentityAndBankForm";
import DocumentUpload from "./forms/documentUpload";

export const steps = [
  {
    key: "personal",
    label: "Personal",
    component: PersonalForm,
  },
  {
    key: "employment",
    label: "Employment",
    component: EmploymentForm,
  },
  {
    key: "identity-and-bank",
    label: "Identity and Bank",
    component: IdentityAndBankForm,
  },
  {
    key: "emergency",
    label: "Emergency",
    component: EmergencyForm,
  },
  {
    key: "documents",
    label: "Documents",
    component: DocumentUpload,
  },
];
