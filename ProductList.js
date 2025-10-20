import React from "react";
import { useDispatch } from "react-redux";
import { addItem } from "../features/cart/cartSlice";

const products = [
  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Phone", price: 25000 },
  { id: 3, name: "Headphones", price: 3000 },
];

function ProductList() {
  const dispatch = useDispatch();

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Products</h2>
      {products.map((p) => (
        <div
          key={p.id}
          style={{
            border: "1px solid #ccc",
            borderRadius: "10px",
            padding: "10px",
            margin: "10px auto",
            width: "300px",
          }}
        >
          <h3>{p.name}</h3>
          <p>Price: ₹{p.price}</p>
          <button onClick={() => dispatch(addItem(p))}>Add to Cart</button>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
