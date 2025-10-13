import type { Game } from "@/types";
import { Card, Heading, Image } from "@chakra-ui/react";
import PlatformIconsList from "./PlatformIconsList";
interface Props {
  game: Game;
}
export default function GameCard({ game }: Props) {
  console.log(game);
  return (
    <Card.Root variant="subtle">
      <Image src={game.background_image} />
      <Card.Body>
        <Heading fontSize="2xl">{game.name}</Heading>
        <PlatformIconsList
          platforms={game.parent_platforms?.map((p) => p.platform)}
        />
      </Card.Body>
    </Card.Root>
  );
}
