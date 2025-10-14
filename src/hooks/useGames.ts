import { useQuery } from "@tanstack/react-query";
import type { FetchGamesResponse, GameQuery } from "@/types";
import apiClient from "@/services/api-client";

export default function useGames(gameQuery: GameQuery) {
  const { data, isLoading, error } = useQuery({
    queryKey: ["games", gameQuery],
    queryFn: () => {
      return apiClient
        .get<FetchGamesResponse>("games", {
          params: {
            genres: gameQuery?.genre?.id,
            platforms: gameQuery?.platform?.id,
            ordering: gameQuery?.sortOrder,
            search: gameQuery?.searchText,
          },
        })
        .then((res) => res.data);
    },
  });
  return { data, isLoading, error };
}
