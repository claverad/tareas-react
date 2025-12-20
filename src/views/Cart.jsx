
import { formatNumber, capitalizeFirstLetter } from '../utils/format.js';
import { useCart } from '../context/CartContext.jsx';
import { useAuthContext } from '../context/AuthContext';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
    const { cart, total, addToCart, removeFromCart, clearCart } = useCart();
    const { isAuthenticated } = useAuthContext();
    const navigate = useNavigate();

    const pagar = () => {

        fetch('http://localhost:5173/api/checkout', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                cart,
                total,
            }),
        })
            .then(response => response.json())
            .then(data => {
                console.log(data);
            })
            .catch(error => {
                console.error(error);
            });
    };

    const handleClearCart = () => {
        pagar();
        toast.success("¡Gracias por tu compra! Estamos preparando tu pedido 🍕");
        clearCart();

        // Esperar 2 segundos antes de navegar para que se vea el mensaje
        setTimeout(() => {
            navigate('/home');
        }, 2000);
    };

    return (
        <div className="cart-container">
            <ToastContainer />
            <h2>Detalles del pedido:</h2>
            {cart.length === 0 ? (
                <p>El carrito está vacío.</p>
            ) : (
                <ul className="card-buttons-carrito">
                    {cart.map(item => (
                        <li key={item.id}>
                            <img src={item.img} alt={item.name} />
                            <span>{capitalizeFirstLetter(item.name)} - ${formatNumber(item.price)}</span>
                            <div className="quantity-controls">
                                <button className="btn btn-secondary" onClick={() => removeFromCart(item)}>-</button>
                                <span>{item.count}</span>
                                <button className="btn btn-danger" onClick={() => addToCart(item)}>+</button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
            <p className="cart-total">Total: ${formatNumber(total)}</p>
            <button className="btn btn-success" disabled={!isAuthenticated} onClick={handleClearCart}>Pagar</button>
        </div>
    );
}

export default Cart