import { useEffect, useState } from "react";
import { Link, useOutletContext } from "react-router";
import styles from "./Home.module.css";

const SLIDES = [
  {
    id: "01",
    label: "AW 26",
    eyebrow: "NEW COLLECTION / AW 26",
    line1: "The Quiet",
    line2: "Season",
    subtitle: "Camel wool, ecru knits and soft tailoring for the cold months.",
    image: "/hero-aw26.jpg",
  },
  {
    id: "02",
    label: "OUTERWEAR",
    eyebrow: "OUTERWEAR / AW 26",
    line1: "Sculpted",
    line2: "Warmth",
    subtitle: "Clean silhouettes and brushed wool coats built for winter.",
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "03",
    label: "ACCESSORIES",
    eyebrow: "ACCESSORIES / AW 26",
    line1: "Simple",
    line2: "Details",
    subtitle: "Understated jewelry and everyday pieces made to last.",
    image:
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1600&q=80",
  },
];

export default function Home() {
  const [products = [], handleCartButton] = useOutletContext() || [];
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(id);
  }, [paused]);

  const slide = SLIDES[active];
  const featured = products.slice(0, 4);

  return (
    <>
      <section className={styles.hero}>
        {SLIDES.map((s, i) => (
          <div
            key={s.id}
            className={`${styles.heroBg} ${
              i === active ? styles.heroBgActive : ""
            }`}
            style={{ backgroundImage: `url("${s.image}")` }}
          />
        ))}
        <div className={styles.heroScrim} />

        <div className={styles.heroInner}>
          <div className={styles.heroCopy} key={slide.id}>
            <p className={styles.eyebrow}>{slide.eyebrow}</p>
            <h1 className={styles.title}>
              <span>{slide.line1}</span>
              <span>{slide.line2}</span>
            </h1>
            <p className={styles.subtitle}>{slide.subtitle}</p>

            <div className={styles.actions}>
              <Link to="/shop" className={styles.btnSolid}>
                Shop Woman →
              </Link>
              <Link to="/shop" className={styles.btnOutline}>
                Shop Man
              </Link>
            </div>
          </div>

          <div className={styles.heroBar}>
            <div className={styles.counter}>
              <span className={styles.counterNum}>{slide.id}</span>
              <span className={styles.counterTotal}>/ 0{SLIDES.length}</span>
            </div>

            <div className={styles.tabs}>
              {SLIDES.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  className={`${styles.tab} ${
                    i === active ? styles.tabActive : ""
                  }`}
                  onClick={() => setActive(i)}
                >
                  <span className={styles.tabLabel}>
                    <span>{s.id}</span>
                    <span>{s.label}</span>
                  </span>
                  <span className={styles.tabTrack}>
                    <span
                      key={`${s.id}-${i === active}`}
                      className={`${styles.tabFill} ${
                        i === active ? styles.tabFillActive : ""
                      } ${paused ? styles.tabFillPaused : ""}`}
                    />
                  </span>
                </button>
              ))}
            </div>

            <div className={styles.controls}>
              <button
                type="button"
                className={styles.iconBtn}
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? "Play" : "Pause"}
              >
                {paused ? "▶" : "❚❚"}
              </button>
              <button
                type="button"
                className={styles.iconBtn}
                onClick={() =>
                  setActive((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)
                }
                aria-label="Previous"
              >
                ←
              </button>
              <button
                type="button"
                className={styles.iconBtn}
                onClick={() => setActive((prev) => (prev + 1) % SLIDES.length)}
                aria-label="Next"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.featured}>
        <div className={styles.featuredHead}>
          <h2 className={styles.featuredTitle}>Selected Pieces</h2>
          <Link to="/shop" className={styles.viewAll}>
            View All →
          </Link>
        </div>

        <div className={styles.grid}>
          {featured.map((p) => (
            <div className={`${styles.card} scroll-zoom`} key={p.id}>
              <div className={styles.imgBox}>
                <img src={p.image} alt={p.title} loading="lazy" />
              </div>
              <div className={styles.cardBody}>
                <p className={styles.cardName}>{p.title}</p>
                <div className={styles.cardRow}>
                  <span className={styles.price}>₹{p.price.toFixed(2)}</span>
                  <button
                    type="button"
                    className={styles.addBtn}
                    onClick={() => handleCartButton(p.id)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
