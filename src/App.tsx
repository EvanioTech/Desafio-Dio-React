import { 
  ChakraProvider,
  Box
} from '@chakra-ui/react'
import { useState } from 'react';

import { Layout } from './components/Layout';
import { Card } from './components/Card';

function App() {
  const [value, setValue] = useState(0)
  return (
    <ChakraProvider>
      <Box minHeight='100vh' backgroundColor='#9413dc' padding='25px'>
        <Layout>
        <Card/>
        </Layout>
      </Box>
    </ChakraProvider>
  );
}

export default App;
