import { Footer } from "./Footer"
import { Header } from "./Header/Header"
import { ChakraProvider, Center } from "@chakra-ui/react"

export const Layout = ({ children }: any) => {
  return(
    <>
    <Center>
      <Header />
    </Center>
      { children }
      <Center>
      <Footer />
      </Center>
      
    </>
  )
}
