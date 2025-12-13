
import { useEffect, useState } from 'react';
import { formatNumber } from '../utils/format.js';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';


const Pizza = () => {
    const [listaPizzas, setListaPizzas] = useState([]);
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();

    useEffect(() => {
        consultarApi();
    }, []);

    const consultarApi = async () => {
        try {
            const respuesta = await fetch('http://localhost:5000/api/pizzas/' + id);
            const datos = await respuesta.json();
            setListaPizzas(datos);
        } catch (error) {
            console.log('Error al consultar la API:', error);
        }
    }

    return (
        <div className="pizza-container">
            {listaPizzas.name && (
                <div className="pizza-detail">
                    <div className="pizza-image-container">
                        <img src={listaPizzas.img} alt={listaPizzas.name} className="pizza-detail-image" />
                    </div>
                    <div className="pizza-info">
                        <h2 className="pizza-title">Pizza {listaPizzas.name}</h2>
                        <p className="pizza-description">{listaPizzas.desc}</p>

                        <div className="pizza-ingredients">
                            <h4>🍕 Ingredientes:</h4>
                            <ul>
                                {listaPizzas.ingredients?.map((ingredient, index) => (
                                    <li key={index}>🔸 {ingredient}</li>
                                ))}
                            </ul>
                        </div>

                        <div className="pizza-price-section">
                            <h3 className="pizza-price">Precio: ${formatNumber(listaPizzas.price)}</h3>
                        </div>

                        <div className="pizza-actions">
                            <button className="btn btn-secondary" onClick={() => navigate('/home')}>
                                ⬅️ Volver al Home
                            </button>
                            <button className="btn btn-primary" onClick={() => addToCart(listaPizzas)}>
                                🛒 Añadir al Carrito
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Pizza