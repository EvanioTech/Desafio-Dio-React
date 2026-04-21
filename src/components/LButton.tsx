import { Button } from "@chakra-ui/react"
import { login } from "../services/login"

interface OnClick {
    onClick: () => void
}

export const LButton = ({ onClick }: OnClick) => {
    return(
            <Button onClick={onClick} colorScheme='teal' size='sm' width='100%' marginTop='5px'>
              Button
            </Button>
            )
}