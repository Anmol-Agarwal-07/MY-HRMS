import { Outlet } from "react-router-dom";
import CompanySetupTabs from "./CompanySetupTabs";

const CompanySetupLayout = () => {
  return (
    <>
      <CompanySetupTabs />
      <Outlet />
    </>
  );
};

export default CompanySetupLayout;