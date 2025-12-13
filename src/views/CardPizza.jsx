
import { formatNumber } from '../utils/format.js';
import { useCart } from '../context/CartContext.jsx';
import { useNavigate } from 'react-router-dom';

const CardPizza = (props) => {

    const { addToCart } = useCart();
    const navigate = useNavigate();

    return (
        <div className="card" style={{ width: '18rem' }}>
            <div className="card-body">
                <img src={props.img} className="card-img-top" alt={`Pizza ${props.name}`} />
                <h5 className="card-title">Pizza {props.name}</h5>
                {/* <p className="card-text">Ingredientes: {props.ingredients.join(', ')}</p> */}
                <ul>
                    {props.ingredients.map((ingredient, index) => (
                        <li key={index}>{ingredient}</li>
                    ))}
                </ul>
                <h6 className="card-subtitle mb-2 text-muted">${formatNumber(props.price)}</h6>
                <div className="card-buttons">
                    <button className="btn btn-secondary" onClick={() => navigate(`/pizza/${props.id}`)}>Ver más</button>
                    <button className="btn btn-primary" onClick={() => addToCart(props)}>Añadir</button>
                </div>
            </div>

        </div>
    )
}

export default CardPizza