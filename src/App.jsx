import React, { useState } from "react";

// Sample static products
const productsData = [
  { id: 1, name: "Laptop", price: 1200, image: "https://via.placeholder.com/150" },
  { id: 2, name: "Headphones", price: 150, image: "https://via.placeholder.com/150" },
  { id: 3, name: "Smartphone", price: 800, image: "https://via.placeholder.com/150" },
  { id: 4, name: "Watch", price: 250, image: "https://via.placeholder.com/150" },
  { id: 5, name: "Camera", price: 600, image: "https://via.placeholder.com/150" },
];

export default function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  // Filter products by name and price
  const filteredProducts = productsData.filter((product) => {
    const matchesName = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPrice = maxPrice === "" || product.price <= parseFloat(maxPrice);
    return matchesName && matchesPrice;
  });

  return (
    <div className="container">
      <h1>Product Catalog</h1>

      <div className="filters">
        <input
          type="text"
          placeholder="Search by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <input
          type="number"
          placeholder="Max price"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />
      </div>

      <div className="products">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div key={product.id} className="product-card">
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p>${product.price}</p>
            </div>
          ))
        ) : (
          <p>No products found.</p>
        )}
      </div>
    </div>
  );
}