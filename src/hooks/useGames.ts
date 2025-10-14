import { useQuery } from "@tanstack/react-query";
import type { Game, GameQuery } from "@/types";
import APIClient from "@/services/api-client";
const apiClient = new APIClient<Game>("/games");
export default function useGames(gameQuery: GameQuery) {
  const { data, isLoading, error } = useQuery({
    queryKey: ["games", gameQuery],
    queryFn: () => {
      return apiClient.getAll({
        params: {
          genres: gameQuery.genre?.id,
          parent_platforms: gameQuery.platform?.id,
          ordering: gameQuery.sortOrder,
          search: gameQuery.searchText,
        },
      });
    },
  });
  return { data, isLoading, error };
}
