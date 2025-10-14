import type { Platform } from "@/types";
import { useQuery } from "@tanstack/react-query";
import APIClient from "@/services/api-client";
const apiClient = new APIClient<Platform>("/platforms/lists/parents");
export default function usePlatforms() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["platforms"],
    queryFn: () => apiClient.getAll(),
  });
  return { data, isLoading, error };
}
