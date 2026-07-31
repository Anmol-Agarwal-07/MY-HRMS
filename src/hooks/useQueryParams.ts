import { useSearchParams } from "react-router-dom";

export const useQueryParams = () => {
  const [searchParams] = useSearchParams();

  return {
    get: (key: string) => searchParams.get(key),
    has: (key: string) => searchParams.has(key),
    all: Object.fromEntries(searchParams.entries()),
  };
};
