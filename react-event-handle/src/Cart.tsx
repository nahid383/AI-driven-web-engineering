import { useState } from "react";

export default function Cart() {
  const [counter, setCounter] = useState(0);

  const handleAddToCart = () => {
    setCounter(counter + 1);
    alert("Product added to cart. Total items: " + (counter + 1));
  };

  return (
    <div>
      <h1>Cart</h1>

      <button onClick={handleAddToCart}>Add</button>

      <p>Items in the cart: {counter}</p>
    </div>
  );
}