import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const DEFAULT_TITLE = "PeopleHub";

export const usePageTitle = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const segments = pathname.split("/").filter(Boolean); // remove empty segments
    const lastSegment = segments.at(-1); // get last segment

    document.title = lastSegment
      ? `${DEFAULT_TITLE} - ${lastSegment}`
      : DEFAULT_TITLE;
  }, [pathname]);
};
