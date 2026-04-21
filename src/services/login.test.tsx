import { login } from "./login"
import { api } from "../api"

describe('login', () => {

    const mockAlert = jest.fn()
    window.alert = mockAlert
    const mockEmail = 'matias@123.com'
    const mockPassword = '123456'

    it('Deve exibir um alert com boas vindas caso o email seja valido', async () => {
        await login(mockEmail, mockPassword)
        expect(mockAlert).toHaveBeenCalledWith('Bem vinda!')
    })

    it('Não deve exibir um alert caso o email seja invalido', async () => {
       await login(' email@invalido.com', 'senhaInvalida')
        expect(mockAlert).not.toHaveBeenCalledWith('email invalido')
    })
})