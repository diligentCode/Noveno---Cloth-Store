import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router";
import styles from "./Nav.module.css";

export default function Nav({ cartCount = 0 }) {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const overHero = pathname === "/" && !scrolled;

  return (
    <nav
      className={`${styles.navBar} ${
        overHero ? styles.navOverHero : styles.navLight
      }`}
    >
      <NavLink to="/" end className={({ isActive }) => (isActive ? styles.active : "")}>
        Home
      </NavLink>
      <NavLink to="/shop" className={({ isActive }) => (isActive ? styles.active : "")}>
        Shop
      </NavLink>
      <NavLink to="/cart" className={({ isActive }) => (isActive ? styles.active : "")}>
        {cartCount > 0 ? `Cart (${cartCount})` : "Cart"}
      </NavLink>
    </nav>
  );
}
