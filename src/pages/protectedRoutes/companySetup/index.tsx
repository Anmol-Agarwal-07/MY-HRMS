import TabbedPageLayout from "@/components/pageLayout/TabbedPageLayout";
import CompanySetupTabs from "./CompanySetupTabs";

const CompanySetupLayout = () => {
  return <TabbedPageLayout tabs={<CompanySetupTabs />} />;
};

export default CompanySetupLayout;
