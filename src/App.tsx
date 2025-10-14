import { Grid, GridItem } from "@chakra-ui/react";
import Navbar from "./components/Navbar";
import GameGrid from "./components/GameGrid";
import Sidebar from "./components/Sidebar";
import { useState } from "react";
import type { GameQuery } from "./types";
import PlatformSelector from "./components/PlatformSelector";

function App() {
  const [gameQuery, setGameQuery] = useState<GameQuery>({} as GameQuery);

  return (
    <Grid
      gridTemplateColumns="250px 1fr"
      minH="100vh"
      gridTemplateRows="auto 1fr"
    >
      <GridItem colSpan={2} p={4}>
        <Navbar />
      </GridItem>
      <GridItem p={4}>
        <Sidebar
          selectedGenre={gameQuery.genre}
          onSelectGenre={(genre) => setGameQuery({ ...gameQuery, genre })}
        />
      </GridItem>
      <GridItem p={4}>
        <PlatformSelector
          selectedPlatform={gameQuery.platform}
          onSelectPlatform={(platform) =>
            setGameQuery({ ...gameQuery, platform })
          }
        />
        <GameGrid gameQuery={gameQuery} />
      </GridItem>
    </Grid>
  );
}

export default App;
