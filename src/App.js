import React, { useState } from "react";
import "./App.css";

function App() {
  const [cartCount, setCartCount] = useState(0);

  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: 129.99,
      inStock: true,
      rating: 4,
      image: "https://source.unsplash.com/400x300/?headphones",
    },
    {
      id: 2,
      name: "Mechanical Keyboard",
      price: 89.99,
      inStock: false,
      rating: 5,
      image: "https://source.unsplash.com/400x300/?keyboard",
    },
    {
      id: 3,
      name: "Smart Watch",
      price: 199.99,
      inStock: true,
      rating: 4,
      image: "https://source.unsplash.com/400x300/?smartwatch",
    },
  ];

  const handleAddToCart = (product) => {
    if (product.inStock) {
      setCartCount(cartCount + 1);
    }
  };

  return (
    <div className="app">
      <h1 className="title">Product Showcase</h1>
      <p className="cart">🛒 Cart: {cartCount}</p>

      <div className="card-container">
        {products.map((product) => (
          <div className="card" key={product.id}>
            <img src={product.image} alt={product.name} />

            <h2>{product.name}</h2>

            <div className="rating">
              {"⭐".repeat(product.rating)}
            </div>

            <p className="price">${product.price}</p>

            <span
              className={
                product.inStock ? "badge in-stock" : "badge out-stock"
              }
            >
              {product.inStock ? "In Stock" : "Out of Stock"}
            </span>

            <button
              className="cart-btn"
              disabled={!product.inStock}
              onClick={() => handleAddToCart(product)}
            >
              {product.inStock ? "Add to Cart" : "Unavailable"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;