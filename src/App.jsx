import { useState, useEffect } from "react";
import Nav from "./Nav";
import "./App.css";

import { Outlet } from "react-router";

function App() {
  const [products, setProducts] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const [fetchProduct] = await Promise.all([
        (await fetch("https://fakestoreapi.com/products")).json(),
      ]);
      await setProducts(fetchProduct);
      await console.log(fetchProduct);
    }

    fetchData();
  }, []);

  if (products === null) {
    return (
      <>
        <h1>Loading</h1>
      </>
    );
  } else {
    return (
      <>
        <Nav></Nav>
        <Outlet />
      </>
    );
  }
}

export default App;
