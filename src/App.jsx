import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar.jsx';
import Home from './components/Home.jsx';
import Footer from './components/Footer.jsx';
import RegisterPage from './components/RegisterPage.jsx';
import Login from './components/Login.jsx';
import Cart from './components/Cart.jsx';
import Pizza from './components/Pizza.jsx';


function App() {

  return (
    <>
      <div>
        <Navbar />
        {/* <Home /> */}
        <Pizza />
        {/* <RegisterPage /> */}
        {/* <Login /> */}
        {/* <Cart /> */}
        <Footer />
      </div>
    </>
  )
}

export default App
