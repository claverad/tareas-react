import './App.css'
import Navbar from './components/Navbar.jsx';
import Home from './views/Home.jsx';
import Footer from './components/Footer.jsx';
import RegisterPage from './views/RegisterPage.jsx';
import Login from './views/Login.jsx';
import Logout from './views/Logout.jsx';
import Cart from './views/Cart.jsx';
import Pizza from './views/Pizza.jsx';
import { Routes, Route, Navigate } from 'react-router-dom';
import NotFound from './views/NotFound.jsx';
import Profile from './components/Profile.jsx';
import { CartProvider } from './context/CartContext.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { useAuthContext } from './context/AuthContext.jsx';

// Componente que usa el contexto - debe estar DENTRO del AuthProvider
function AppRoutes() {
  const { isAuthenticated } = useAuthContext();

  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/logout" element={<Logout />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/profile" element={isAuthenticated ? <Profile /> : <Navigate to="/login" />} />
        <Route path="/pizza/:id" element={<Pizza />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <AppRoutes />
      </CartProvider>
    </AuthProvider>
  )
}

export default App
