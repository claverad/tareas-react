
import { formatNumber, capitalizeFirstLetter } from '../utils/format.js';
import { useCart } from '../context/CartContext.jsx';
import { useAuthContext } from '../context/AuthContext';

const Cart = () => {
    const { cart, total, addToCart, removeFromCart, clearCart } = useCart();
    const { isAuthenticated } = useAuthContext();

    return (
        <div>
            <h2>Detalles del pedido:</h2>
            {cart.length === 0 ? (
                <p>El carrito está vacío.</p>
            ) : (
                <ul className="card-buttons-carrito">
                    {cart.map(item => (
                        <li key={item.id}>
                            <img src={item.img} alt={item.name} width="70" />
                            {capitalizeFirstLetter(item.name)} ${formatNumber(item.price)}
                            <button className="btn btn-danger" onClick={() => addToCart(item)}>+</button>
                            <span>{item.count}</span>
                            <button className="btn btn-secondary" onClick={() => removeFromCart(item)}>-</button>
                        </li>
                    ))}
                </ul>
            )}
            <p>Total: ${formatNumber(total)}</p>
            <button className="btn btn-success" disabled={!isAuthenticated}>Pagar</button>
        </div>
    );
}

export default Cart