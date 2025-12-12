import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'
import Nav from './components/navbar/nav.jsx'
import Hero from './components/hero/hero.jsx'
import About from './components/about/about.jsx'
import Footer from './components/footer/footer.jsx'
import Dashboardlayout from './pages/dashboard/Dashboardlayout.jsx'
import FetchAxios from './components/fetch-axios.jsx'
import AsyncAxiosExample from './components/fetch-axios-async.jsx'


function App() {
  const [count, setCount] = useState(0)

  return (
    <Routes>
      <Route path="/" element={
        <>
          <Nav />
          <Hero />
          <About />
          <FetchAxios />
          <AsyncAxiosExample />
          <Footer /> 
        </>
      } />
      <Route path="/dashboard/*" element={<Dashboardlayout />} />
    </Routes>
  )
}

export default App
