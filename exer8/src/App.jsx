import { useState } from "react";
import NavigationList from "./NavigationList";
import ProductList from "./ProductList";
import "./style.css";

const menus = [
  { name: "Appliances", url: "#", id: 1 },
  { name: "Groceries", url: "#", id: 2 },
  { name: "Gadgets", url: "#", id: 3 },
  { name: "Clothing", url: "#", id: 4 },
];

const products = [
  { name: "iPhone ni Esnyr", price: 143, url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRW12VWvHLmUAgRLZHfNEMA8UKpqEqtS7Q-UA&s", id: 1 },
  { name: "Boyfriend", price: 499, url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiTWJRz9lA8VViKYpOXbYg-_cyGPQdqIVS1A&s", id: 2 },
  { name: "Girlfriend", price: 29, url: "https://vcover-hz-pic.wetvinfo.com/vcover_hz_pic/0/7j0rgwufkouxxv31730712658661_2vbHcTO7/0", id: 3 },
  { name: "Computer", price: 10, url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_s7Fcs34d2S6koj_Fz3NfXOw9dAhiRQdLNw&s", id: 4 },
];

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  const removeFromCart = (index) => {
    const newCart = []; //create exmpty new cart
    for (let i = 0; i < cart.length; i++) { // ilagay mo lahat dito 
      if (i !== index) { // except doon sa gusto mo idelete
        // https://www.w3schools.com/jsref/jsref_push.asp
        newCart.push(cart[i]); 
      }
    }
    setCart(newCart); // ipasa mo ung list (excluding ung sa niremove mo)
  };

  return (
    <div className="app-container">
      <div className="app">
        <h1 className="main-header">Jeoff Nathaniel Conde CMSC 100 EX 09</h1> 
        <NavigationList data={menus} />
        <ProductList data={products} addToCart={addToCart} />
      </div>
      <div className="cart">
        <h3>🛒 Cart ({cart.length})</h3>
        {cart.map((item, index) => (
          <div className="cart-item" key={index}>
            <span>{item.name}</span>
            <button onClick={() => removeFromCart(index)}>Remove</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
