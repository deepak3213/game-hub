import { useQuery } from "@tanstack/react-query";

import APIClient from "@/services/api-client";
import type { Genre } from "@/types";
const apiClient = new APIClient<Genre>("/genres");
export default function useGenres() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["genres"],
    queryFn: () => apiClient.getAll(),
  });
  return { data, isLoading, error };
}
