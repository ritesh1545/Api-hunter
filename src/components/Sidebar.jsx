import { Button, VStack, Text } from "@chakra-ui/react"

export default function Sidebar({ setSort }) {
  return (
    <VStack
      w="220px"
      h="100vh"
      bg="lightgreen
      "
      p="20px"
      spacing="20px"
      color="white"
    >
      <Text fontSize="2xl" fontWeight="bold">
        Sort ☕
      </Text>

      <Button w="100%" colorScheme="blackAlpha" onClick={() => setSort("")}>
        Default
      </Button>

      <Button w="100%" colorScheme="blackAlpha" onClick={() => setSort("title")}>
        Name
      </Button>

      <Button w="100%" colorScheme="blackAlpha" onClick={() => setSort("price")}>
        Price
      </Button>
    </VStack>
  )
}