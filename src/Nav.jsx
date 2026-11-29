import styles from "./Nav.module.css";
import { Link } from "react-router";
export default function Nav() {
  return (
    <>
      <nav className={styles.navBar}>
        <Link to="/">Home</Link>
        <Link to={"/shop"}>Shop</Link>
        <Link to={"/cart"}>Cart</Link>
      </nav>
    </>
  );
}
