import { SimpleGrid, Text } from "@chakra-ui/react";
import useGames from "../hooks/useGames";
import GameCard from "./GameCard";
import GameCardSkeleton from "./GameCardSkeleton";
export default function GameGrid() {
  const { games, error, isLoading } = useGames();
  const skeletons = Array.from({ length: 8 }, (_, i) => (
    <GameCardSkeleton key={i} />
  ));

  return (
    <>
      {error && <Text>{error}</Text>}
      <SimpleGrid columns={{ sm: 1, md: 2, lg: 3, xl: 4 }} gap={5}>
        {isLoading ? skeletons : games.map((game) => <GameCard game={game} />)}
      </SimpleGrid>
    </>
  );
}
