
import { useEffect, useState } from 'react';
import { formatNumber } from '../utils/format.js';

const Pizza = () => {

    const [listaPizzas, setListaPizzas] = useState([]);

    useEffect(() => {
        consultarApi();
    }, []);

    const consultarApi = async () => {
        try {
            const respuesta = await fetch('http://localhost:5000/api/pizzas/p001');
            const datos = await respuesta.json();
            setListaPizzas(datos);
        } catch (error) {
            console.log('Error al consultar la API:', error);
        }
    }

    return (
        <div className="pizza-container">
            <div className="card-body">
                {listaPizzas.name && (
                    <>
                        <h3>Pizza {listaPizzas.name}</h3>
                        <p>Precio: $ {formatNumber(listaPizzas.price)}</p>
                        <p>Ingredientes:</p>
                        <ul>
                            {listaPizzas.ingredients?.map((ingredient, index) => (
                                <li key={index}>{ingredient}</li>
                            ))}
                        </ul>
                        <div><img src={listaPizzas.img} alt={listaPizzas.name} /></div>
                        <p className="pizza-description">{listaPizzas.desc}</p>
                    </>
                )}
            </div>
        </div>
    )
}

export default Pizza