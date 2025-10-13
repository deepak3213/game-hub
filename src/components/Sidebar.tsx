import useGenres from "@/hooks/useGenres";
import getCroppedImageUrl from "@/services/image-url";
import {
  Button,
  Heading,
  HStack,
  Image,
  List,
  Spinner,
  Text,
} from "@chakra-ui/react";

export default function Sidebar() {
  const { data, isLoading, error } = useGenres();
  if (isLoading) {
    return <Spinner />;
  }
  if (error) {
    return <Text>{error}</Text>;
  }
  return (
    <>
      <Heading fontSize="2xl" marginBottom={3}>
        Genres
      </Heading>
      <List.Root variant="plain">
        {data?.map((genre) => (
          <List.Item key={genre.id} paddingY="5px">
            <HStack>
              <Button variant="plain" pl="0px">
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
