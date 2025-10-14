import { SimpleGrid, Text } from "@chakra-ui/react";
import useGames from "../hooks/useGames";
import GameCard from "./GameCard";
import GameCardSkeleton from "./GameCardSkeleton";
import type { GameQuery } from "@/types";
interface Props {
  gameQuery: GameQuery;
}
export default function GameGrid({ gameQuery }: Props) {
  const { data, error, isLoading } = useGames(gameQuery);
  const skeletons = Array.from({ length: 8 }, (_, i) => (
    <GameCardSkeleton key={i} />
  ));

  return (
    <>
      {error && <Text>{error}</Text>}
      <SimpleGrid columns={{ sm: 1, md: 2, lg: 3, xl: 4 }} gap={5} pt="2rem">
        {isLoading ? skeletons : data?.map((game) => <GameCard game={game} />)}
      </SimpleGrid>
    </>
  );
}
