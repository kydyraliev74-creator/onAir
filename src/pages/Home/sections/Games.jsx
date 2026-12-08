import styles from "./Games.module.scss";
import useHorizontalDragScroll from "../../../shared/hooks/useHorizontalDragScroll";
import {
  clearCardZoomOrigin,
  setCardZoomOrigin,
} from "../../../shared/utils/cardZoom";
import { useNavigate } from "react-router-dom";

const GAMES = [
  { title: "Super Mario", image: "/images/mario.png" },
  { title: "Fortnite", image: "/images/fortnite.png" },
  { title: "Battlefield", image: "/images/Battlefield_2042_Cover_Art.png" },
  { title: "Batman", image: "/images/games-Standard-Block-batman3.png" },
  { title: "Sony", image: "/images/sonyfirstparty.png" },
  { title: "Warrior", image: "/images/Mask group.png" },
  { title: "Sonic", image: "/images/Sonic_DashPlus.png" },
];

function Games() {
  const dragScroll = useHorizontalDragScroll();
  const navigate = useNavigate();

  return (
    <section className={styles.section}>
      <div className={styles.heading}>
        <h2>Games</h2>

        <button
          type="button"
          className={styles.viewAll}
          onClick={() => navigate("/games")}
        >
          View all <span>›</span>
        </button>
      </div>

      <div
        className={styles.grid}
        onPointerDown={dragScroll.onPointerDown}
        onClickCapture={dragScroll.onClickCapture}
      >
        {GAMES.map((game, index) => (
          <button
            type="button"
            className={styles.card}
            key={game.title}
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
            <img src={game.image} alt={game.title} />

            <span className={styles.cardInfo}>
              <strong>{game.title}</strong>
              <span className={styles.playLabel}>Explore</span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

export default Games;
