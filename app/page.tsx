import { Button, Grid, GridItem, HStack, Show } from "@chakra-ui/react"

export default function Page(){
  return(
    <>
    <Grid templateAreas={{lg:`"nav nav" "aside main"`,
      base:`"nav" "main"`
    }}>
      <GridItem area="nav" bg="coral">Nav</GridItem>
      <Show above="lg">

      <GridItem area="aside" bg="gold">Aside</GridItem>
      </Show>
      <GridItem area="main"bg="dodgerblue">Main</GridItem>
    </Grid>
    <div>hello world</div>
   
    </>
  )
}