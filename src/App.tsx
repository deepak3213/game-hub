import { Grid, GridItem } from "@chakra-ui/react";
import Navbar from "./components/Navbar";
import GameGrid from "./components/GameGrid";
import Sidebar from "./components/Sidebar";

function App() {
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
        <Sidebar />
      </GridItem>
      <GridItem p={4}>
        <GameGrid />
      </GridItem>
    </Grid>
  );
}

export default App;
