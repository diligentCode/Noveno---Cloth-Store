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
            <div className="productCard" key={p.id} id={p.id}>
              <img src={p.image} style={{ width: "200px" }} alt="" />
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
