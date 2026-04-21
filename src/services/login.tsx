
import { api } from "../api"
interface UserData {
    email: string,
    password: string,
    name: string
}

export const login = async(email: string, password: string): Promise<void> => {
    const data = await api as UserData
   
    if(email === data.email && password === data.password){
        alert('Bem vinda!' + data.name)
    }else{
        alert('Email ou senha inválidos!')
    }
    
}
