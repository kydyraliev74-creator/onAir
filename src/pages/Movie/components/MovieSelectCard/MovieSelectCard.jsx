import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import styles from "./MovieSelectCard.module.scss";
import { MOVIES } from "../../../../shared/data/movieSelection";

 export function MovieSelectCard({ movie, isSelected, onSelect, index }) {
  const cardRef = useRef(null);
  const [isRevealed, setIsRevealed] = useState(
    () => typeof window === "undefined" || !("IntersectionObserver" in window),
  );

  useEffect(() => {
    const card = cardRef.current;
    if (!card || !("IntersectionObserver" in window)) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIsRevealed(true);
        observer.unobserve(entry.target);
      },
      { threshold: 0.15 },
    );

    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  return (
    <article
      ref={cardRef}
      className={`${styles["ms-card"]} ${isRevealed ? styles.revealed : ""} ${isSelected ? styles["ms-card--selected"] : ""}`}
      style={{ "--reveal-delay": `${Math.min(index, 7) * 65}ms` }}
      onClick={() => onSelect(movie.id)}
    >
      <div className={styles["ms-card__poster"]}>
        {movie.img ? (
          <img
            className={styles["ms-card__image"]}
            src={movie.img}
            alt={`${movie.title} poster`}
            draggable="false"
          />
        ) : (
          <div
            className={styles["ms-card__art"]}
            style={{
              "--poster-color": movie.color,
              "--poster-accent": movie.accent,
            }}
            aria-label={`${movie.title} poster artwork`}
          >
            {movie.title}
          </div>
        )}
        <div className={styles["ms-card__overlay"]}>
          <div className={styles["ms-card__info"]}>
            <h3 className={styles["ms-card__title"]}>{movie.title}</h3>
            <p className={styles["ms-card__meta"]}>
              {movie.meta.map((item, metaIndex) => (
                <span className={styles["ms-card__meta-item"]} key={item}>
                  {metaIndex > 0 && (
                    <i
                      className={styles["ms-card__separator"]}
                      aria-hidden="true"
                    />
                  )}
                  {item}
                </span>
              ))}
            </p>
            <button
              className={styles["ms-card__watch"]}
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                onSelect(movie.id);
              }}
              aria-label={`Watch ${movie.title}`}
            >
              Watch Now
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function MovieSelect({
  showViewAll = true,
  compactBottom = false,
}) {
  const movieRowRef = useRef(null);
  const dragRef = useRef({ active: false, startX: 0, scrollLeft: 0 });
  const draggedRef = useRef(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedMovieId = Number(searchParams.get("movie"));
  const selectedId = MOVIES.some((movie) => movie.id === requestedMovieId)
    ? requestedMovieId
    : null;
  const [isDragging, setIsDragging] = useState(false);
  const selected = MOVIES.find((m) => m.id === selectedId);

  const stopDragging = useCallback(() => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    setIsDragging(false);
  }, []);

  useEffect(() => {
    const handleMouseMove = (event) => {
      if (!dragRef.current.active || !movieRowRef.current) return;

      const distance = event.clientX - dragRef.current.startX;
      if (Math.abs(distance) > 3) draggedRef.current = true;
      movieRowRef.current.scrollLeft = dragRef.current.scrollLeft - distance;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", stopDragging);
    window.addEventListener("blur", stopDragging);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", stopDragging);
      window.removeEventListener("blur", stopDragging);
    };
  }, [stopDragging]);

  const handleMouseDown = (event) => {
    if (event.button !== 0 || !movieRowRef.current) return;

    dragRef.current = {
      active: true,
      startX: event.clientX,
      scrollLeft: movieRowRef.current.scrollLeft,
    };
    draggedRef.current = false;
    setIsDragging(true);
  };

  const handleRowClick = (event) => {
    if (!draggedRef.current) return;
    event.preventDefault();
    event.stopPropagation();
    draggedRef.current = false;
  };

  const selectMovie = (movieId) => {
    const params = new URLSearchParams(searchParams);
    params.set("movie", String(movieId));
    setSearchParams(params);
  };

  return (
    <div className={styles.ms}>
      <section
        className={`${styles.ms__section} ${compactBottom ? styles["ms__section--compact"] : ""}`}
      >
        <div className={styles["ms__section-head"]}>
          <h2>Popular Movies</h2>
          {showViewAll && <Link to="/movies/all">View all ›</Link>}
        </div>

        <div
          ref={movieRowRef}
          className={`${styles.ms__row} ${isDragging ? styles.dragging : ""}`}
          onMouseDown={handleMouseDown}
          onMouseUp={stopDragging}
          onClickCapture={handleRowClick}
        >
          {MOVIES.map((movie, index) => (
            <MovieSelectCard
              key={movie.id}
              movie={movie}
              isSelected={movie.id === selectedId}
              onSelect={selectMovie}
              index={index}
            />
          ))}
        </div>

        {selected && (
          <p className={styles.ms__selected}>
            Выбрано: <b>{selected.title}</b> ({selected.year}, {selected.genre})
          </p>
        )}
      </section>
    </div>
  );
}
