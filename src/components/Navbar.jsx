import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { formatNumber } from '../utils/format.js';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { useAuthContext } from '../context/AuthContext';

const NavbarComponent = () => {
    const { total } = useCart();
    const { isAuthenticated } = useAuthContext();
    console.log("isAuthenticated: ", isAuthenticated);
    return (
        <Navbar bg="dark" variant="dark" expand="lg">
            <Container>
                <Navbar.Brand>Pizzería Mamma Mia</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">
                        <Link to="/" className="text-white ms-3 text-decoration-none">🍕 Home</Link>
                    </Nav>
                    <Link to="/menu" className="text-white ms-3 text-decoration-none">Menu</Link>
                    {isAuthenticated ? (
                        <Nav>
                            <Link to="/profile" className="text-white ms-3 text-decoration-none">🔓 Profile</Link>
                            <Link to="/logout" className="text-white ms-3 text-decoration-none">🔓 Logout</Link>
                        </Nav>
                    ) : <Nav>
                        <Link to="/login" className="text-white ms-3 text-decoration-none">🔐 Login</Link>
                        <Link to="/register" className="text-white ms-3 text-decoration-none">🔐 Register</Link>
                    </Nav>}
                    {total > 0 && (
                        <Nav>
                            <Link to="/cart" className="text-white ms-3 text-decoration-none">🛒 Total: $ {formatNumber(total)}</Link>
                        </Nav>
                    )}
                </Navbar.Collapse>
            </Container>
        </Navbar>
    )
}
export default NavbarComponent;
