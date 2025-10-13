import useData from "./useData";
import type { Genre } from "@/types";

export default function useGenres() {
  return useData<Genre>("/genres");
}
