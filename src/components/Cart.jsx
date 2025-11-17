
import { useState } from 'react';
import { pizzaCart } from '../pizzas';
import { formatNumber, capitalizeFirstLetter } from '../utils/format';

const Cart = () => {

    const [cart, setCart] = useState(pizzaCart || []);

    const addToCart = (pizza) => {
        setCart((cart) => {
            // Si la pizza ya está en el carrito, suma cantidad
            const found = cart.find(item => item.id === pizza.id);
            if (found) {
                return cart.map(item =>
                    item.id === pizza.id ? { ...item, count: item.count + 1 } : item
                );
            }
            // Si no está, la agrega con cantidad 1
            return [...cart, { ...pizza, count: 1 }];
        });
    }

    const removeFromCart = (pizza) => {
        setCart((cart) => {
            const found = cart.find(item => item.id === pizza.id);

            if (found.count === 1) {
                return cart.slice().filter(item => item.id !== pizza.id);
            }
            return cart.map(item =>
                item.id === pizza.id ? { ...item, count: item.count - 1 } : item
            );
        });

    }

    // función para vaciar el carrito
    const clearCart = () => setCart([]);

    // Total
    const total = cart.reduce((acc, item) => acc + (item.price * item.count), 0);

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
            <button className="btn btn-success">Pagar</button>
        </div>
    );
}

export default Cart