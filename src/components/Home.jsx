
import Header from './Header';
import CardPizza from './CardPizza';
import { use, useEffect, useState } from 'react';
import { pizzas } from '../pizzas';

const Home = () => {

    //const [listaPizzas, setListaPizzas] = useState(pizzas);
    const [listaPizzas, setListaPizzas] = useState([]);

    useEffect(() => {
        consultarApi();
    }, []);

    const consultarApi = async () => {
        try {
            const respuesta = await fetch('http://localhost:5000/api/pizzas');
            const datos = await respuesta.json();
            setListaPizzas(datos);
        } catch (error) {
            console.log('Error al consultar la API:', error);
        }
        setListaPizzas(datos);
    }


    return (
        <>
            <Header
                title="¡Pizzería Mamma mia!"
                description="¡Tenemos las mejores pizzas que podrás encontrar!"
            />
            <div className="pizza-list">
                {listaPizzas.map((pizza) => (
                    <CardPizza
                        key={pizza.id}
                        name={pizza.name}
                        price={pizza.price}
                        ingredients={pizza.ingredients}
                        imagen={pizza.img}
                    />
                ))}
            </div>

        </>
    )
}
export default Home
