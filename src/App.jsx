import { useState } from 'react'

import AppRoutes from './routes/AppRoutes.jsx'

import Navbar from './shared/components/Navbar.jsx'
import Footer from './shared/components/Footer.jsx'

function App() {
  return(
    <>
      <Navbar/>
      <AppRoutes/>
      <Footer/>
    </>
  )
}

export default App
