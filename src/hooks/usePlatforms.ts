import type { Platform } from "@/types";
import type { FetchResponse } from "./useData";
import { useQuery } from "@tanstack/react-query";
import apiClient from "@/services/api-client";

export default function usePlatforms() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["platforms"],
    queryFn: () =>
      apiClient
        .get<FetchResponse<Platform>>("platforms/lists/parents")
        .then((res) => res.data),
  });
  return { data, isLoading, error };
}
