
import React from "react";
import Product from "./Product";
import "./style.css";

function ProductList({ data, addToCart }) {
  return (
    <div className="product-list">
      {data.map((product) => (
        <Product
          key={product.id}
          name={product.name}
          price={product.price}
          url={product.url}
          addToCart={addToCart}
        />
      ))}
    </div>
  );
}


export default ProductList;
