import { useQuery } from "@tanstack/react-query";

import apiClient from "@/services/api-client";
import type { Genre } from "@/types";
import type { FetchResponse } from "./useData";

export default function useGenres() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["genres"],
    queryFn: () => {
      return apiClient
        .get<FetchResponse<Genre>>("/genres")
        .then((res) => res.data);
    },
  });
  return { data, isLoading, error };
}
