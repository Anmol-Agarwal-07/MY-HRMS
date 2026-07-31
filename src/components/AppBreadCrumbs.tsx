import { Breadcrumbs, Link, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useBreadcrumbData } from "@/hooks/breadCrumbs/useBreadCrumbs";

const AppBreadcrumbs = () => {
  const { crumbs } = useBreadcrumbData();
  const navigate = useNavigate();

  return (
    <Breadcrumbs
      separator="›"
      sx={{
        fontSize: {
          xs: 16,
          sm: 18,
          md: 20,
        },
        overflow: "hidden",
        whiteSpace: "nowrap",
        "& .MuiBreadcrumbs-ol": {
          flexWrap: "nowrap",
        },
        "& .MuiBreadcrumbs-li": {
          minWidth: 0,
        },
      }}
    >
      {crumbs.map((crumb, index) => {
        const isLast = index === crumbs.length - 1;

        return isLast ? (
          <Typography
            key={crumb.path}
            sx={{
              fontSize: {
                xs: 16,
                sm: 18,
                md: 20,
              },
              whiteSpace: "nowrap",
              color: "black",
              fontWeight: 600,
            }}
          >
            {crumb.title}
          </Typography>
        ) : (
          <Link
            key={crumb.path}
            underline="hover"
            sx={{
              fontSize: {
                xs: 16,
                sm: 18,
                md: 20,
              },
              whiteSpace: "nowrap",
              cursor: "pointer",
              color: "black",
              opacity: 0.8,
              fontWeight: 400,
              transition: "all 0.2s ease",
              "&:hover": {
                opacity: 1,
                color: "black",
              },
            }}
            onClick={() => navigate(crumb.path)}
          >
            {crumb.title}
          </Link>
        );
      })}
    </Breadcrumbs>
  );
};

export default AppBreadcrumbs;
