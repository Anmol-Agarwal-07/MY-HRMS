import TabbedPageLayout from "@/components/pageLayout/TabbedPageLayout";
import HomeTabs from "./HomeTabs";

const HomeLayout = () => {
  return <TabbedPageLayout tabs={<HomeTabs />} />;
};

export default HomeLayout;
