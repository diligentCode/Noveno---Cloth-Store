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
  }

  function handleDecrease(id) {
    if (cartList === null) return;
    const newList = cartList
      .map((p) => (p.id === id ? { ...p, quantity: p.quantity - 1 } : p))
      .filter((p) => p.quantity > 0);
    setCartList(newList.length > 0 ? newList : null);
  }

  function handleRemove(id) {
    if (cartList === null) return;
    const newList = cartList.filter((p) => p.id !== id);
    setCartList(newList.length > 0 ? newList : null);
  }

  useEffect(() => {
    async function fetchData() {
      const [fetchProduct] = await Promise.all([
        (await fetch("https://fakestoreapi.com/products")).json(),
      ]);
      setProducts(fetchProduct);
    }

    fetchData();
  }, []);

  const cartCount = cartList
    ? cartList.reduce((acc, item) => acc + item.quantity, 0)
    : 0;

  if (products === null) {
    return <h1 className="loading">Loading</h1>;
  } else {
    return (
      <>
        <Nav cartCount={cartCount} />
        <Outlet
          context={[
            products,
            handleCartButton,
            cartList,
            handleDecrease,
            handleRemove,
          ]}
        />
      </>
    );
  }
}

export default App;
