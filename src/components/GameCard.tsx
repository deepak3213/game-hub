import type { Game } from "@/types";
import { Card, Heading, Image } from "@chakra-ui/react";
interface Props {
  game: Game;
}
export default function GameCard({ game }: Props) {
  return (
    <Card.Root>
      <Image src={game.background_image} />
      <Card.Body>
        <Heading fontSize="2xl">{game.name}</Heading>
      </Card.Body>
    </Card.Root>
  );
}
