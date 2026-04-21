import { Box, Center,Text } from "@chakra-ui/react"

export const Header  = () => {
  return(
    <Box
    backgroundColor={"orange"}
    borderRadius={20}
    maxWidth={500}
    padding={15}
    marginBottom={5}
    >
      <Center>
    <Text fontSize={40} color={"white"} fontWeight={"bold"}>Dio Bank</Text>
      
    
    </Center>
    </Box>
  )
}
