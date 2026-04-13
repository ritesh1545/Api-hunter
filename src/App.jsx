import { useState } from "react"
import CoffeeList from "./components/CoffeeList"
import Sidebar from "./components/Sidebar"
import { Flex, Box, Text } from "@chakra-ui/react"

function App() {
  const [sort, setSort] = useState("")

  return (
    <Flex bg="gray.50" minH="100vh">
      <Sidebar setSort={setSort} />

      <Box flex="1">
        <Text
          fontSize="3xl"
          p="20px"
          fontWeight="bold"
          color="teal.600"
        >
          Coffee Menu
        </Text>

        <CoffeeList sort={sort} />
      </Box>
    </Flex>
  )
}

export default App