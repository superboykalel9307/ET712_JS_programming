import './App.css';
import ProductList from './components/productlist';
import { useState } from 'react';
import cart from './images/cart.png';

function App() {
  const[cart,setCart] = useState([]);
  
  {/*find the product is already in the cart */}
  const addToCart = (product) => {
    const existingProduct = cart.find((item) => item.id === product.id);
    if (existingProduct) {
      // If the product is already in the cart, increase its quantity
     setCart(
        cart.map((item) =>{
          if (item.id === product.id) {
            return { ...item, quantity: item.quantity + 1 };
          }
          else{
            return item;
          }
        })
      )
    }
  
    // If the product is not in the cart, add it with quantity 1
    else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  return (
    <div className="App">
      <h1> Welcome to Kal-el Rohttis supermarket</h1>
      <ProductList cart={cart} setCart={setCart} />
    </div>
  );
}

export default App;
