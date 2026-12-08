import { useEffect, useRef, useState } from "react";
import { MovieSelectCard } from "../../components/MovieSelectCard/MovieSelectCard";
import styles from "./MovieCategories.module.scss";

export const MOVIE_ROWS = [
  {
    id: "more-movies",
    title: "More Movies",
    movies: [
      {
        id: 8,
        title: "The Batman",
        color: "#211d26",
        accent: "#8e2834",
        meta: ["2022", "Action"],
      },
      {
        id: 9,
        title: "Dune: Part Two",
        color: "#453120",
        accent: "#c17a3d",
        meta: ["2024", "Sci-Fi"],
      },
      {
        id: 10,
        title: "Oppenheimer",
        color: "#292329",
        accent: "#c35329",
        meta: ["2023", "Drama"],
      },
      {
        id: 11,
        title: "Barbie",
        color: "#731d63",
        accent: "#ef75ad",
        meta: ["2023", "Comedy"],
      },
      {
        id: 12,
        title: "Spider-Man: Across the Spider-Verse",
        color: "#172443",
        accent: "#bd263d",
        meta: ["2023", "Animation"],
      },
      {
        id: 13,
        title: "Everything Everywhere All at Once",
        color: "#21454a",
        accent: "#b8578d",
        meta: ["2022", "Adventure"],
      },
      {
        id: 41,
        title: "Poor Things",
        color: "#26313b",
        accent: "#9b7bab",
        meta: ["2023", "Drama"],
      },
    ],
  },
  {
    id: "recommended-movies",
    title: "Recommended Movies",
    movies: [
      {
        id: 14,
        title: "Inception",
        color: "#182127",
        accent: "#377080",
        meta: ["2010", "Sci-Fi"],
      },
      {
        id: 15,
        title: "Interstellar",
        color: "#141b28",
        accent: "#566b9a",
        meta: ["2014", "Adventure"],
      },
      {
        id: 16,
        title: "The Matrix",
        color: "#101e1c",
        accent: "#3e8b64",
        meta: ["1999", "Action"],
      },
      {
        id: 17,
        title: "Arrival",
        color: "#33332c",
        accent: "#898b65",
        meta: ["2016", "Sci-Fi"],
      },
      {
        id: 18,
        title: "Blade Runner 2049",
        color: "#30201e",
        accent: "#d4784c",
        meta: ["2017", "Sci-Fi"],
      },
      {
        id: 19,
        title: "Gravity",
        color: "#101d30",
        accent: "#4f86bb",
        meta: ["2013", "Thriller"],
      },
      {
        id: 42,
        title: "Eternal Sunshine of the Spotless Mind",
        color: "#284047",
        accent: "#64a6aa",
        meta: ["2004", "Romance"],
      },
    ],
  },
  {
    id: "trending-movies",
    title: "Trending Movies",
    movies: [
      {
        id: 20,
        title: "Parasite",
        color: "#24352b",
        accent: "#7fa06d",
        meta: ["2019", "Thriller"],
      },
      {
        id: 21,
        title: "Knives Out",
        color: "#33241d",
        accent: "#bd8d4a",
        meta: ["2019", "Mystery"],
      },
      {
        id: 22,
        title: "La La Land",
        color: "#222041",
        accent: "#d87874",
        meta: ["2016", "Romance"],
      },
      {
        id: 23,
        title: "Whiplash",
        color: "#1e1a1b",
        accent: "#a4463b",
        meta: ["2014", "Drama"],
      },
      {
        id: 24,
        title: "Mad Max: Fury Road",
        color: "#34241c",
        accent: "#d88138",
        meta: ["2015", "Action"],
      },
      {
        id: 25,
        title: "The Grand Budapest Hotel",
        color: "#402b40",
        accent: "#dd8c9d",
        meta: ["2014", "Comedy"],
      },
      {
        id: 38,
        title: "The Prestige",
        color: "#20252c",
        accent: "#99734f",
        meta: ["2006", "Mystery"],
      },
      {
        id: 43,
        title: "The Truman Show",
        color: "#253039",
        accent: "#74a7aa",
        meta: ["1998", "Drama"],
      },
    ],
  },
  {
    id: "top-rated-movies",
    title: "Top Rated Movies",
    movies: [
      {
        id: 26,
        title: "A Quiet Place",
        color: "#1e2926",
        accent: "#879b77",
        meta: ["2018", "Horror"],
      },
      {
        id: 27,
        title: "Joker",
        color: "#322327",
        accent: "#bb4d3e",
        meta: ["2019", "Drama"],
      },
      {
        id: 28,
        title: "John Wick: Chapter 4",
        color: "#171d2d",
        accent: "#456a9c",
        meta: ["2023", "Action"],
      },
      {
        id: 29,
        title: "The Shawshank Redemption",
        color: "#29313b",
        accent: "#a07c4a",
        meta: ["1994", "Drama"],
      },
      {
        id: 30,
        title: "Titanic",
        color: "#172c3c",
        accent: "#5d9bb5",
        meta: ["1997", "Romance"],
      },
      {
        id: 31,
        title: "The Dark Knight",
        color: "#1a1b20",
        accent: "#555b68",
        meta: ["2008", "Action"],
      },
      {
        id: 39,
        title: "Forrest Gump",
        color: "#334331",
        accent: "#b28a54",
        meta: ["1994", "Drama"],
      },
      {
        id: 44,
        title: "The Green Mile",
        color: "#1f332e",
        accent: "#73936b",
        meta: ["1999", "Drama"],
      },
    ],
  },
];

function MovieRow({ id, title, movies }) {
  const rowRef = useRef(null);
  const storageKey = `onair:movie-row-scroll:${id}`;
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return undefined;

    const savedPosition = window.sessionStorage.getItem(storageKey);
    if (savedPosition !== null) {
      const position = Number(savedPosition);
      if (Number.isFinite(position)) row.scrollLeft = position;
    }

    const updateScrollButtons = () => {
      setCanScrollPrev(row.scrollLeft > 4);
      setCanScrollNext(row.scrollLeft + row.clientWidth < row.scrollWidth - 4);
      window.sessionStorage.setItem(storageKey, String(row.scrollLeft));
    };

    updateScrollButtons();
    row.addEventListener("scroll", updateScrollButtons, { passive: true });
    window.addEventListener("resize", updateScrollButtons);

    return () => {
      row.removeEventListener("scroll", updateScrollButtons);
      window.removeEventListener("resize", updateScrollButtons);
    };
  }, [storageKey]);

  const scroll = (direction) => {
    const row = rowRef.current;
    if (!row) return;

    row.scrollBy({
      left: direction * row.clientWidth * 0.8,
      behavior: "smooth",
    });
  };

  return (
    <section
      className={`${styles["ms__section"]} ${styles.section}`}
      aria-labelledby={`${id}-title`}
    >
      <div className={styles["ms__section-head"]}>
        <h2 id={`${id}-title`}>{title}</h2>

        <div className={styles.controls}>
          <button
            type="button"
            onClick={() => scroll(-1)}
            disabled={!canScrollPrev}
            aria-label={`Scroll to previous ${title.toLowerCase()}`}
          >
            ‹
          </button>

          <button
            type="button"
            onClick={() => scroll(1)}
            disabled={!canScrollNext}
            aria-label={`Scroll to next ${title.toLowerCase()}`}
          >
            ›
          </button>
        </div>
      </div>

      <div className={styles["ms__row"]} ref={rowRef}>
        {movies.map((movie, index) => (
          <MovieSelectCard
            key={movie.id}
            movie={movie}
            isSelected={movie.id === selectedId}
            onSelect={setSelectedId}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}

export default function MoreMovies() {
  return (
    <div className={styles.ms}>
      {MOVIE_ROWS.map((row) => (
        <MovieRow key={row.id} {...row} />
      ))}
    </div>
  );
}
