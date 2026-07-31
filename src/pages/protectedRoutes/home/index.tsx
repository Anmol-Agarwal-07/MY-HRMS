import { Outlet } from "react-router-dom";
import HomeTabs from "./HomeTabs";

const HomeLayout = () => {
  return (
    <>
      <HomeTabs />
      <Outlet />
    </>
  );
};

export default HomeLayout;
