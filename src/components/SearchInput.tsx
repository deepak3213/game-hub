import { Input, InputGroup, Box } from "@chakra-ui/react";
import { useRef } from "react";
import { BsSearch } from "react-icons/bs";

interface Props {
  onSearch: (searchText: string) => void;
}

export default function SearchInput({ onSearch }: Props) {
  const ref = useRef<HTMLInputElement>(null);

  return (
    <Box
      as="form"
      onSubmit={(e) => {
        e.preventDefault();
        if (ref.current) onSearch(ref.current.value);
      }}
      w="100%"
      display="flex"
      justifyContent="center"
    >
      <InputGroup
        startElement={<BsSearch />}
        w="100%" // responsive width
        maxW="900px" // never overflow
      >
        <Input
          ref={ref}
          placeholder="Search Games..."
          variant="subtle"
          borderRadius="2xl"
        />
      </InputGroup>
    </Box>
  );
}
