import "./Cart.css";
import { useOutletContext } from "react-router";

export default function Cart() {
  const [products, handleCartButton, cartList, handleDecrease, handleRemove] =
    useOutletContext();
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
                <img className="cartThumb" src={p.image} alt={p.title} />
                <div className="cartDetails">
                  <p className="cartTitle">{p.title}</p>
                  <p className="cartPrice">₹{p.price.toFixed(2)}</p>
                  <div className="cartActions">
                    <div className="qtyBox">
                      <button
                        type="button"
                        onClick={() => handleDecrease(p.id)}
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => handleCartButton(p.id)}
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      className="removeBtn"
                      onClick={() => handleRemove(p.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <p className="itemTotal">
                  ₹{(p.price * item.quantity).toFixed(2)}
                </p>
              </div>
            );
          })
        ) : (
          <p className="cartEmpty">Your bag is empty.</p>
        )}
        <p className="grandTotal">
          <span>Grand Total</span>
          <span>₹{sum.toFixed(2)}</span>
        </p>
      </div>
    </>
  );
}
