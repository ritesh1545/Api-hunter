import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { fetchCoffee } from "../redux/coffeeSlice"
import { Grid, Box, Image, Text, Spinner } from "@chakra-ui/react"

export default function CoffeeList({ sort }) {
  const dispatch = useDispatch()
  const { data, loading } = useSelector((state) => state.coffee)

  useEffect(() => {
    dispatch(fetchCoffee(sort))
  }, [dispatch, sort])

  if (loading) {
    return <Spinner size="xl" m="20px" />
  }

  return (
    <Grid templateColumns="repeat(3, 1fr)" gap="25px" p="20px">
      {data.map((item) => (
        <Box
          key={item.id}
          borderRadius="15px"
          boxShadow="xl"
          overflow="hidden"
          bg="green"
          _hover={{ transform: "scale(1.05)", transition: "0.3s" }}
        >
          <Image src={item.image} h="200px" w="100%" objectFit="cover" />

          <Box p="12px">
            <Text fontSize="lg" fontWeight="bold" color="gray.00">
              {item.title}
            </Text>

            <Text color="teal.500" fontWeight="bold">
              ₹ {item.price}
            </Text>
          </Box>
        </Box>
      ))}
    </Grid>
  )
}