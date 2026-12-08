import { useNavigate } from "react-router-dom";
import styles from "./PopularMovie.module.scss";
import useHorizontalDragScroll from "../../../../shared/hooks/useHorizontalDragScroll";
import {
  clearCardZoomOrigin,
  setCardZoomOrigin,
} from "../../../../shared/utils/cardZoom";

const POPULAR_MOVIES = [
  { title: "Along for the Ride", image: "/images/Rectangle 157-2.png" },
  { title: "Red Notice", image: "/images/Rectangle 158.png" },
  { title: "About Time", image: "/images/Rectangle 159.png" },
  { title: "Legacies", image: "/images/Rectangle 160.png" },
  { title: "The White Queen", image: "/images/Rectangle 161.png" },
  { title: "Charlie's Angels", image: "/images/Rectangle 162.png" },
];

function PopularMovie() {
  const dragScroll = useHorizontalDragScroll();
  const navigate = useNavigate();

  return (
    <section className={styles.section}>
      <div className={styles.heading}>
        <h2>Popular Movies</h2>

        <button
          type="button"
          className={styles.viewAll}
          onClick={() => navigate("/movies/all")}
        >
          View all <span>›</span>
        </button>
      </div>

      <div
        className={styles.grid}
        onPointerDown={dragScroll.onPointerDown}
        onClickCapture={dragScroll.onClickCapture}
      >
        {POPULAR_MOVIES.map((movie, index) => (
          <button
            type="button"
            className={styles.card}
            key={movie.image}
            style={{ "--card-index": index }}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") {
                setCardZoomOrigin(event.currentTarget);
              }
            }}
            onPointerLeave={(event) => clearCardZoomOrigin(event.currentTarget)}
            onFocus={(event) => setCardZoomOrigin(event.currentTarget)}
            onBlur={(event) => clearCardZoomOrigin(event.currentTarget)}
          >
            <img src={movie.image} alt={movie.title} />

            <span className={styles.cardInfo}>
              <strong>{movie.title}</strong>
              <span className={styles.watchLabel}>Watch Now</span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

export default PopularMovie;
