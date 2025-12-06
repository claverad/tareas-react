import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar.jsx';
import Home from './views/Home.jsx';
import Footer from './components/Footer.jsx';
import RegisterPage from './views/RegisterPage.jsx';
import Login from './views/Login.jsx';
import Cart from './views/Cart.jsx';
import Pizza from './views/Pizza.jsx';
import { Routes, Route } from 'react-router-dom';
import NotFound from './views/NotFound.jsx';
import Profile from './components/Profile.jsx';
import { CartProvider } from './context/CartContext.jsx';

function App() {

  return (
    <CartProvider>
      <div>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/pizza/p001" element={<Pizza />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </div>
    </CartProvider>
  )
}

export default App
