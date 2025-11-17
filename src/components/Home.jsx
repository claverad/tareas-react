
import Header from './Header';
import CardPizza from './CardPizza';
import { useState } from 'react';
import { pizzas } from '../pizzas';

const Home = () => {

    const [listaPizzas, setListaPizzas] = useState(pizzas);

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
