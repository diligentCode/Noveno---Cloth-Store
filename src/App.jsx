import { useState, useEffect } from "react";
import Nav from "./Nav";
import "./App.css";

import { Outlet } from "react-router";

function App() {
  const [products, setProducts] = useState(null);
  const [cartList, setCartList] = useState(null);

  function handleCartButton(id) {
    if (cartList === null) {
      const newList = [{ id: id, quantity: 1 }];
      setCartList(newList);
      return;
    }
    let exist = cartList.some((item) => item.id === id);
    if (exist) {
      const newList = cartList.map((p) => {
        return p.id === id ? { ...p, quantity: p.quantity + 1 } : p;
      });
      setCartList(newList);
    } else {
      const newList = [...cartList, { id: id, quantity: 1 }];
      setCartList(newList);
    }

    console.log(cartList);
  }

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
        <Outlet context={[products, handleCartButton, cartList]} />
      </>
    );
  }
}

export default App;
