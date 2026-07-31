import { CircularProgress } from "@mui/material";

interface LoaderProps {
  size?: number;
}

const Loader = ({ size = 32 }: LoaderProps) => {
  return (
    <div className="flex items-center justify-center w-full h-full">
      <CircularProgress
        size={size}
        sx={{
          color: (theme) => theme.palette.primary.main,
        }}
      />
    </div>
  );
};

export default Loader;
