import { useOutletContext } from "react-router";
import "./Shop.css";

export default function Shop() {
  const [products, handleCartButton] = useOutletContext();

  return (
    <>
      <h1 className="shopHeader">Fresh Collection of the Season!</h1>
      <div className="productContainer">
        {products.map((p) => {
          return (
            <div className="productCard scroll-zoom" key={p.id} id={p.id}>
              <img src={p.image} alt={p.title} loading="lazy" />
              <p className="productTitle">{p.title}</p>
              <p className="productPrice">₹{p.price.toFixed(2)}</p>
              <button onClick={() => handleCartButton(p.id)}>
                Add to Cart
              </button>
            </div>
          );
        })}
      </div>
    </>
  );
}
