import "./Cart.css";
import { useOutletContext } from "react-router";
export default function Cart() {
  const [products, , cartList] = useOutletContext();
  let sum = 0;
  return (
    <>
      <h1 className="cartHeader">Your Shopping Bag</h1>
      <div className="cartList">
        {cartList !== null ? (
          cartList.map((item) => {
            const p = products.find((product) => item.id === product.id);
            sum = sum + p.price * item.quantity;
            return (
              <div className="cartCard" key={p.id}>
                <p>{p.title}</p>
                <p>{p.name}</p>
                <p>{p.price}</p>
                <p>{item.quantity}</p>
                <p>Total Price : {p.price * item.quantity}</p>
              </div>
            );
          })
        ) : (
          <></>
        )}
        <p className="grandTotal"> Grand Total : {sum}</p>
      </div>
    </>
  );
}
