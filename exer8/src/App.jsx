import { useState } from "react";
import NavigationList from "./NavigationList";
import ProductList from "./ProductList";
import "./style.css";

const menus = [
  // nav buttons
  { name: "Appliances", url: "#", id: 1 },
  { name: "Groceries", url: "#", id: 2 },
  { name: "Gadgets", url: "#", id: 3 },
  { name: "Clothing", url: "#", id: 4 },
];

const products = [
  // available products
  { name: "iPhone ni Esnyr", price: 143, url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRW12VWvHLmUAgRLZHfNEMA8UKpqEqtS7Q-UA&s", id: 1 },
  { name: "Boyfriend", price: 499, url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiTWJRz9lA8VViKYpOXbYg-_cyGPQdqIVS1A&s", id: 2 },
  { name: "Girlfriend", price: 29, url: "https://vcover-hz-pic.wetvinfo.com/vcover_hz_pic/0/7j0rgwufkouxxv31730712658661_2vbHcTO7/0", id: 3 },
  { name: "Computer", price: 10, url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_s7Fcs34d2S6koj_Fz3NfXOw9dAhiRQdLNw&s", id: 4 },
];

function App() {
  const [cart, setCart] = useState([]);
  // gets the state of a cart

  const addToCart = (item) => {
    let index = null;
  
    for (let i = 0; i < cart.length; i++) {
      if (cart[i].name === item.name) {
        index = i;
        break;
        // find the index that wants to be added (if may dupe na)
      }
    }
  
    if (index !== null) {
      // if meron na
      const newCart = [...cart];
      newCart[index].quantity += 1;
      setCart(newCart);
    }
    
    else {
      // if wala pa
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };
  
  const removeFromCart = (index) => {
    const newCart = [];
  
    for (let i = 0; i < cart.length; i++) {
      if (i === index) {
        // ito ung gusto mo idelete
        const item = cart[i];
  
        if (item.quantity > 1) {
          // decrement lang if meron 
          newCart.push({ ...item, quantity: item.quantity - 1 });
        }
        
      }
      
      else {
        // if isa nalang, edi remove na as whole
        newCart.push(cart[i]);
      }
    }
  
    setCart(newCart); // update cart
  };
  


  return (
    <div className="app-container">
      <div className="app">
        <h1 className="main-header">Jeoff Nathaniel Conde CMSC 100 EX 09</h1>

        {/* Navigation buttons */}
        <NavigationList data={menus} />

        {/* Products */}
        <ProductList data={products} addToCart={addToCart} />
      </div>

      {/* Cart area */}
      <div className="cart">
        <h3>🛒 Cart ({cart.reduce((total, item) => total + item.quantity, 0)})</h3>
        {cart.map((item, index) => (
          <div className="cart-item" key={index}>
            <span>{item.name} × {item.quantity}</span>
            <button onClick={() => removeFromCart(index)}>Remove</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
