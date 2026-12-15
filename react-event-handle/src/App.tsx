import { Suspense } from "react";
import "./App.css";
import Users from "./Users";
import Todos from "./Todos";

function App() {
  function handleClick() {
    alert("Button clicked!");
  }

  const handleAddToCart = (id: number) => {
    alert("Product added to cart with ID: " + id);
  };

  // // Create the promise only once
  // const userDataPromise = fetch(
  //   "https://jsonplaceholder.typicode.com/users"
  // ).then((response) => response.json());

  const userDataPromise = async() => {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await res.json();
    return data;
  }

  return (
    <>
      {/*
      <button onClick={handleClick}>Click me</button>

      <button onClick={() => handleAddToCart(123)}>
        Add to Cart
      </button>

      <Cart />
      */}
      <Todos></Todos>
      <Suspense fallback={<div>Loading...</div>}>
        <Users userDataPromise={userDataPromise()} />
      </Suspense>
    </>
  );
}

export default App;