import { useState } from 'react';
import './App.css';

function Welcome({ name }) {
  return <h1>Привкт, {name}!</h1>;
}

function ProductCard({ name, price, image }) {
  const [count, setCount] = useState(0); /* юзстейт для хранения количества*/

  return (
    <div className="productsredbull">
      <img src={image} alt={name} className="imageredbull"/>
      <h3 className="redbullname">{name}</h3>
      <p className="redbullprice">Цена: {price} р.</p>
      <div className="counterredbull">
        <button onClick={() => setCount(count > 0 ? count - 1 : 0)} className="counterknopka">-</button>
        <span className="redbullvalue">{count}</span>
        <button onClick={() => setCount(count + 1)} className="counterknopka">+</button>
        <button onClick={() => setCount(0)} className="counterknopka">Отмена</button>
      </div>
      <button onClick={() => setCount(count + 1)} className="addknopka">Добавить в корзину</button>
    </div>
  );
}
function App() {
  const products = [
    {
      name: "Red Bull оригинальный",
      price: 150,
      image: "image/original.png"
    },
    {
      name: "Red Bull тропический",
      price: 160,
      image: "image/tropic.png"
    },
    {
      name: "Red Bull с ягодами асаи",
      price: 155,
      image: "image/acai.png"
    },
  ];

  return (
    <div className="app">
      <Welcome name="Дарья" />
      <h1>Магазин Red Bull</h1>
      <div className="productsredbull">
        {products.map(function(product) {
            return (
              <ProductCard /* испольуется мап для того чтобы автоматически создать карточку для каждого товара  */
                name={product.name}
                price={product.price}
                image={product.image}
              />/*в основном компоненте app несколько карточек товара*/
            );
        })}
      </div>
    </div>
  );
}
export default App;
