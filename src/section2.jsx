import { useState } from "react";
import styles from "./section2.module.scss";
import useHorizontalDragScroll from "./shared/hooks/useHorizontalDragScroll";
import { clearCardZoomOrigin, setCardZoomOrigin } from "./shared/utils/cardZoom";

const MOVIES = [
  { title: "Along for the Ride", image: "/images/Rectangle 157-2.png" },
  { title: "Red Notice", image: "/images/Rectangle 158.png" },
  { title: "About Time", image: "/images/Rectangle 159.png" },
  { title: "Legacies", image: "/images/Rectangle 160.png" },
  { title: "The White Queen", image: "/images/Rectangle 161.png" },
  { title: "Charlie's Angels", image: "/images/Rectangle 162.png" },
];

const GENRES = ["All", "Action", "Drama", "Comedy"];

function Section2() {
  const [genre, setGenre] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const dragScroll = useHorizontalDragScroll();

  return (
    <section className={styles.section}>
      <div className={styles.heading}>
        <h2>New Movies</h2>
        <div className={styles.genreMenu}>
          <button
            type="button"
            className={styles.viewAll}
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
          >
            {genre === "All" ? "View all" : genre}
            <span>›</span>
          </button>
          {menuOpen && (
            <div className={styles.dropdown}>
              {GENRES.map((item) => (
                <button
                  type="button"
                  key={item}
                  onClick={() => {
                    setGenre(item);
                    setMenuOpen(false);
                  }}
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div
        className={styles.movieGrid}
        onPointerDown={dragScroll.onPointerDown}
        onClickCapture={dragScroll.onClickCapture}
      >
        {MOVIES.map((movie, index) => (
          <button
            type="button"
            className={styles.movieCard}
            key={movie.title}
            style={{ "--card-index": index }}
            onClick={() => setSelected(movie)}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") {
                setCardZoomOrigin(event.currentTarget);
              }
            }}
            onPointerLeave={(event) =>
              clearCardZoomOrigin(event.currentTarget)
            }
            onFocus={(event) => setCardZoomOrigin(event.currentTarget)}
            onBlur={(event) => clearCardZoomOrigin(event.currentTarget)}
            aria-label={`Choose ${movie.title}`}
          >
            <img src={movie.image} alt={movie.title} />
            <span className={styles.movieInfo}>
              <strong>{movie.title}</strong>
              <span className={styles.watchLabel}>Watch Now</span>
            </span>
          </button>
        ))}
      </div>

      <button type="button" className={styles.adBanner}>
        Ad Banner
      </button>

      {selected && (
        <div className={styles.modal} role="dialog" aria-modal="true">
          <button
            type="button"
            className={styles.modalBackdrop}
            aria-label="Close"
            onClick={() => setSelected(null)}
          />
          <div className={styles.modalCard}>
            <button
              type="button"
              className={styles.close}
              onClick={() => setSelected(null)}
              aria-label="Close"
            >
              ×
            </button>
            <img src={selected.image} alt="" />
            <div>
              <small>Selected movie</small>
              <h3>{selected.title}</h3>
              <button type="button" className={styles.watch}>
                Watch now
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Section2;