import { createContext, useState, useContext } from 'react';
import { pizzaCart } from '../pizzas';

// Crear el contexto
const CartContext = createContext();

// Hook personalizado para usar el contexto
export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart debe ser usado dentro de un CartProvider');
    }
    return context;
};

// Provider del contexto
export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState(pizzaCart || []);

    // Calcular el total
    const total = cart.reduce((acc, item) => acc + (item.price * item.count), 0);

    // Función para agregar al carrito
    const addToCart = (pizza) => {
        setCart((cart) => {
            const found = cart.find(item => item.id === pizza.id);
            if (found) {
                return cart.map(item =>
                    item.id === pizza.id ? { ...item, count: item.count + 1 } : item
                );
            }
            return [...cart, { ...pizza, count: 1 }];
        });
    };

    // Función para quitar del carrito
    const removeFromCart = (pizza) => {
        setCart((cart) => {
            const found = cart.find(item => item.id === pizza.id);
            if (found.count === 1) {
                return cart.filter(item => item.id !== pizza.id);
            }
            return cart.map(item =>
                item.id === pizza.id ? { ...item, count: item.count - 1 } : item
            );
        });
    };

    // Función para vaciar el carrito
    const clearCart = () => setCart([]);

    const value = {
        cart,
        total,
        addToCart,
        removeFromCart,
        clearCart
    };

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
};
