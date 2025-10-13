import useData from "./useData";
import type { Game } from "@/types";
export default function useGames() {
  return useData<Game>("/games");
}
