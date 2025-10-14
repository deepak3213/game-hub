import type { Platform } from "@/types";
import { HStack, Icon } from "@chakra-ui/react";
import type { IconType } from "react-icons";
import { BsGlobe } from "react-icons/bs";
import { FaAndroid, FaApple, FaLinux, FaWindows, FaXbox } from "react-icons/fa";
import { FaPlaystation } from "react-icons/fa6";
import { MdPhoneIphone } from "react-icons/md";
import { SiNintendo } from "react-icons/si";

interface Props {
  platforms: Platform[];
}
const iconMap: { [key: string]: IconType } = {
  pc: FaWindows,
  playstation: FaPlaystation,
  xbox: FaXbox,
  nintendo: SiNintendo,
  mac: FaApple,
  linux: FaLinux,
  android: FaAndroid,
  ios: MdPhoneIphone,
  web: BsGlobe,
};
export default function PlatformIconsList({ platforms }: Props) {
  return (
    <HStack marginY={3}>
      {platforms?.map((platform) => {
        const IconComponent = iconMap[platform.slug];
        if (!IconComponent) return null; // skip if undefined

        return (
          <Icon
            key={platform.id}
            as={IconComponent}
            boxSize={5}
            color="gray.500"
          />
        );
      })}
    </HStack>
  );
}
