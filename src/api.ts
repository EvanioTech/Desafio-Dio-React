

const conta = {
    email: 'matias@123.com',
    password: '123456', 
    name: 'Matias'

}


export const api = new Promise((resolve) =>{
    setTimeout(() => {
        resolve(conta)
    }, 3000)
})