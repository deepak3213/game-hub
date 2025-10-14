import useData from "./useData";
import type { Game, GameQuery } from "@/types";
export default function useGames(gameQuery: GameQuery) {
  return useData<Game>(
    "/games",
    {
      params: {
        genres: gameQuery?.genre?.id,
        platform: gameQuery?.platform?.id,
        sortOrder: gameQuery?.sortOrder,
      },
    },
    [gameQuery]
  );
}
