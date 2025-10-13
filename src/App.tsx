import { Grid, GridItem } from "@chakra-ui/react";

function App() {
  return (
    <Grid
      gridTemplateColumns="250px 1fr"
      minH="100vh"
      gridTemplateRows="3rem auto"
    >
      <GridItem colSpan={2} p={4}>
        Navbar
      </GridItem>
      <GridItem p={4}>Sidebar</GridItem>
      <GridItem p={4}>Main Games</GridItem>
    </Grid>
  );
}

export default App;
