
import {Box, Center, Input} from "@chakra-ui/react"
import { LButton } from "./LButton"
import { useEffect, useState } from "react"
import { login } from "../services/login"
import { api } from "../api"

interface UserData {
    email: string,
    password: string,
    name: string
}
export const Card = ( ) => {
  const [email, setEmail] = useState<string> ('')
  const [password, setPassword] = useState<string>('')
  const [userData, setUserData] = useState<null | UserData>()


  useEffect(() => {
    const getData = async () => {
      const data: any | UserData = await api
      setUserData(data)
      
    }
    getData()
  }, [])

  console.log(userData)
  return(
    <Box backgroundColor='#FFFFFF' borderRadius='25px' padding='15px' >
      
          <Center>
            
            <h1>Faça o login</h1>
          </Center>
          <Input
           placeholder="email"
           value={email} onChange={(e) => setEmail(e.target.value)} />
          <Input placeholder="password" value={password} onChange={(e) => setPassword(e.target.value)}/>
          <Center>
           <LButton onClick={() => login(email, password)}/> 
          </Center>
        </Box>
  )
}