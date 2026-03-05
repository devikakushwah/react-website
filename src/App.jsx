import { ErrorBoundary } from 'react-error-boundary'
import Header from './Nav/Header'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import Home from './UI/Home'
import Footer from './UI/Footer'
import Login from "./UI/Login"
import Men from './Men/Men'
import Women from './Women/Women'
import CreateAccount from './UI/CreateAccount'
function App() {


  return (
    <>
      <ErrorBoundary fallback={<p> Something went wrong!</p>}>

        <Header />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/men' element={<Men />} />
          <Route path='/women' element={<Women />} />
          <Route path='/login' element={<Login />} />
          <Route path='/create-account' element={<CreateAccount />} />
        </Routes>

        <Footer />
      </ErrorBoundary>
    </>
  )
}

export default App
