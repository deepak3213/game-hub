import { HStack, Image, Text } from "@chakra-ui/react";
import logo from "../assets/logo.webp";
import { ColorModeButton } from "./ui/color-mode";
import SearchInput from "./SearchInput";
interface Props {
  onSearch: (searchText: string) => void;
}
export default function Navbar({ onSearch }: Props) {
  return (
    <HStack>
      <Image src={logo} boxSize="60px" />
      <Text>Navbar</Text>
      <SearchInput onSearch={onSearch} />
      <ColorModeButton marginLeft="auto" />
    </HStack>
  );
}
