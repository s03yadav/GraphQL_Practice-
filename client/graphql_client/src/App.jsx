import { ApolloProvider } from '@apollo/client/react'
import React from 'react'
import Home from './components/home'
import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client'
import LazyQuery from './components/LazyQuery'
import Navbar from './components/Navbar'
import { Routes, Route} from 'react-router-dom'
import Login from './components/LoginForm'
import Register from './components/Register'
import CompleteRegisteration from './components/completeRegisteration'

const client = new ApolloClient({
  link: new HttpLink({
    uri: import.meta.env.VITE_GRAPHQL_ENDPOINT
  }),
  cache: new InMemoryCache()
})

const App = () => {
  return (
    <>
      <ApolloProvider client={client}>
        <Routes>
            <Route path='/' element={<> <Navbar /> <Home /></>} />
            <Route path='/login' element={<> <Navbar /> <Login /></>} />
            <Route path='/register' element={<> <Navbar /> <Register /></>} />
            <Route path='/complete_registeration' element={<> <Navbar /> <CompleteRegisteration /></>} />
        </Routes>
      </ApolloProvider>
    </>
  )
}

export default App