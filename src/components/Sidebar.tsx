import useGenres from "@/hooks/useGenres";
import getCroppedImageUrl from "@/services/image-url";
import type { Genre } from "@/types";
import {
  Button,
  Heading,
  HStack,
  Image,
  List,
  Spinner,
  Text,
} from "@chakra-ui/react";
interface Props {
  selectedGenre: Genre | null;
  onSelectGenre: (genre: Genre) => void;
}
export default function Sidebar({ selectedGenre, onSelectGenre }: Props) {
  const { data, isLoading, error } = useGenres();
  if (isLoading) {
    return <Spinner borderWidth="5px" />;
  }
  if (error) {
    return <Text>{error.message}</Text>;
  }
  return (
    <>
      <Heading fontSize="2xl" marginBottom={3}>
        Genres
      </Heading>
      <List.Root variant="plain">
        {data?.results.map((genre) => (
          <List.Item key={genre.id} paddingY="5px">
            <HStack>
              <Button
                variant="plain"
                pl="0px"
                fontSize="1rem"
                onClick={() => onSelectGenre(genre)}
                fontWeight={genre.id === selectedGenre?.id ? "bold" : "normal"}
              >
                <Image
                  boxSize="32px"
                  borderRadius={8}
                  objectFit="cover"
                  src={getCroppedImageUrl(genre.image_background)}
                />
                {genre.name}
              </Button>
            </HStack>
          </List.Item>
        ))}
      </List.Root>
    </>
  );
}
