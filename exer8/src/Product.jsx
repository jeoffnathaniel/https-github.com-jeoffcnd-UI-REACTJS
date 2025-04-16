import React from "react";
import "./style.css";


const Product = ({ name, price, url, addToCart }) => {
    return (
      <div className="product">
        <img src={url} className="product-image" alt={name} />
        <h3>{name}</h3>
        <p>Price: ${price}</p>
        <button onClick={() => addToCart({ name, price })}>Add to Cart</button>
      </div>
    );
  };
  
  export default Product;
  