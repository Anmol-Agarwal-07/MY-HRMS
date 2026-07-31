import { useQuery } from "@tanstack/react-query";
import { getUserById } from "../../api/services/users/userApi";
import { getUserId } from "@/appSingleton/authSingleton";

export const useCurrentUser = () => {
  const userId = getUserId();

  return useQuery({
    queryKey: ["currentUser", userId],
    queryFn: () => getUserById(userId!),
    enabled: !!userId,
    staleTime: 5 * 60 * 1000,
  });
};
