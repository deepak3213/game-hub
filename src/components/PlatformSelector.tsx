import usePlatforms from "@/hooks/usePlatforms";
import type { Platform } from "@/types";
import { Button, Menu, Portal } from "@chakra-ui/react";
import { BsChevronDown } from "react-icons/bs";

interface Props {
  selectedPlatform: Platform | null;
  onSelectPlatform: (platform: Platform) => void;
}

const PlatformSelector = ({ selectedPlatform, onSelectPlatform }: Props) => {
  const { data, error } = usePlatforms();

  if (error) return null;
  return (
    <Menu.Root size="md">
      <Menu.Trigger asChild>
        <Button variant="outline" size="lg">
          {selectedPlatform ? selectedPlatform.name : "Platforms"}
          <BsChevronDown />
        </Button>
      </Menu.Trigger>
      <Portal>
        <Menu.Positioner>
          <Menu.Content minWidth="250px">
            {data?.results.map((item) => (
              <Menu.Item
                key={item.id}
                value={item.name}
                fontSize="0.9rem"
                onClick={() => onSelectPlatform(item)}
              >
                {item.slug}
              </Menu.Item>
            ))}
          </Menu.Content>
        </Menu.Positioner>
      </Portal>
    </Menu.Root>
  );
};

export default PlatformSelector;
