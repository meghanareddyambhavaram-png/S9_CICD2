import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data.products))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="container">
      <h2>Products</h2>

      <div className="grid">
        {products.map((p) => (
          <div className="card" key={p.id}>
            <img src={p.thumbnail} alt={p.title} />

            <div className="info">
              <h3>{p.title}</h3>
              <p><b>ID:</b> {p.id}</p>
              <p><b>Brand:</b> {p.brand}</p>
              <p><b>Category:</b> {p.category}</p>
              <p><b>Price:</b> ₹ {p.price}</p>
              <p><b>Discount:</b> {p.discountPercentage}%</p>
              <p><b>Rating:</b> {p.rating}</p>
              <p><b>Stock:</b> {p.stock}</p>
              <p><b>Warranty:</b> {p.warrantyInformation || "—"}</p>
              <p><b>Shipping:</b> {p.shippingInformation || "Standard"}</p>
              <p><b>Return:</b> {p.returnPolicy || "Not specified"}</p>
              <p className="desc">{p.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
