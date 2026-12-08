import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./MovieCarusel.module.scss";
import { MOVIES } from "../../../../shared/data/movies";

function Chevron({ direction = "right" }) {
  return (
    <svg
      className={`${styles.chevron} ${
        direction === "left" ? styles.chevronLeft : ""
      }`}
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        d="M8.5 3.5 17 12l-8.5 8.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MovieCard({ movie, onWatch, index = 0 }) {
  const cardRef = useRef(null);
  const navigate = useNavigate();

  const [isRevealed, setIsRevealed] = useState(
    () => typeof window === "undefined" || !("IntersectionObserver" in window),
  );

  useEffect(() => {
    const card = cardRef.current;

    if (!card || !("IntersectionObserver" in window)) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsRevealed(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(card);

    return () => observer.disconnect();
  }, []);

  const poster =
    movie.poster_url ||
    movie.poster ||
    movie.thumbnail ||
    movie.image ||
    movie.img;

  const genres = Array.isArray(movie.genres)
    ? movie.genres
        .map((genre) => (typeof genre === "string" ? genre : genre.name))
        .filter(Boolean)
        .join(", ")
    : typeof movie.genre === "string"
      ? movie.genre
      : Array.isArray(movie.genre)
        ? movie.genre.join(", ")
        : "";

  const meta = movie.meta?.length
    ? movie.meta
    : [
        movie.year,
        movie.duration_min ? `${movie.duration_min} мин` : null,
        genres || null,
        movie.rating ? `★ ${movie.rating}` : null,
      ].filter(Boolean);

  const handleWatch = () => {
    if (onWatch) {
      onWatch(movie);
    } else {
      navigate(`/movies/details/${movie.id}`);
    }
  };

  return (
    <article
      ref={cardRef}
      className={`${styles.card} ${isRevealed ? styles.revealed : ""}`}
      style={{
        "--reveal-delay": `${Math.min(index, 7) * 65}ms`,
      }}
      aria-label={movie.title}
    >
      <div className={styles.cardSurface}>
        {poster ? (
          <img
            className={styles.posterImage}
            src={poster}
            alt={`${movie.title} poster`}
            loading="lazy"
            draggable="false"
          />
        ) : (
          <div
            className={styles.posterArtwork}
            style={{
              "--poster-color": movie.color || "#202b38",
              "--poster-accent": movie.accent || "#8295ad",
            }}
            aria-hidden="true"
          >
            <span className={styles.artTitle}>{movie.title}</span>
          </div>
        )}

        <div className={styles.shade} />

        <div className={styles.info}>
          <h3 className={styles.cardTitle}>{movie.title}</h3>

          {meta.length > 0 && (
            <p className={styles.meta}>
              {meta.map((item, index) => (
                <span className={styles.metaItem} key={`${item}-${index}`}>
                  {index > 0 && (
                    <i className={styles.separator} aria-hidden="true" />
                  )}
                  {item}
                </span>
              ))}
            </p>
          )}

          <button
            className={styles.watchButton}
            type="button"
            onClick={handleWatch}
            aria-label={`Watch ${movie.title}`}
          >
            Watch Now
          </button>
        </div>
      </div>
    </article>
  );
}

export default function Movies({
  title = "Movies",
  items = MOVIES,
  onViewAll,
  onWatch,
}) {
  const trackRef = useRef(null);

  const dragRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    startLeft: 0,
  });

  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const updateArrows = useCallback(() => {
    const track = trackRef.current;

    if (!track) return;

    setCanScrollPrev(track.scrollLeft > 4);

    setCanScrollNext(
      track.scrollLeft + track.clientWidth < track.scrollWidth - 4,
    );
  }, []);

  useEffect(() => {
    const track = trackRef.current;

    if (!track) return undefined;

    updateArrows();

    let frame = 0;

    const scheduleArrowUpdate = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateArrows);
    };

    track.addEventListener("scroll", scheduleArrowUpdate, { passive: true });

    window.addEventListener("resize", scheduleArrowUpdate);

    const resizeObserver = new ResizeObserver(scheduleArrowUpdate);

    resizeObserver.observe(track);

    return () => {
      cancelAnimationFrame(frame);

      track.removeEventListener("scroll", scheduleArrowUpdate);

      window.removeEventListener("resize", scheduleArrowUpdate);

      resizeObserver.disconnect();
    };
  }, [items.length, updateArrows]);

  const scrollByPage = (direction) => {
    const track = trackRef.current;

    if (!track) return;

    track.scrollBy({
      left: direction * track.clientWidth * 0.78,
      behavior: "smooth",
    });
  };

  const handlePointerDown = (event) => {
    if (
      event.pointerType !== "mouse" ||
      event.button !== 0 ||
      event.target.closest?.("button")
    ) {
      return;
    }

    const track = trackRef.current;

    if (!track) return;

    dragRef.current = {
      active: true,
      moved: false,
      startX: event.clientX,
      startLeft: track.scrollLeft,
    };
  };

  const handlePointerMove = (event) => {
    const drag = dragRef.current;
    const track = trackRef.current;

    if (!drag.active || !track) return;

    const distance = event.clientX - drag.startX;

    if (!drag.moved && Math.abs(distance) > 6) {
      drag.moved = true;
      setIsDragging(true);
      track.setPointerCapture(event.pointerId);
    }

    if (drag.moved) {
      track.scrollLeft = drag.startLeft - distance;
    }
  };

  const handlePointerEnd = (event) => {
    const drag = dragRef.current;

    if (!drag.active) return;

    drag.active = false;

    if (drag.moved) {
      const track = trackRef.current;

      if (track?.hasPointerCapture(event.pointerId)) {
        track.releasePointerCapture(event.pointerId);
      }

      setIsDragging(false);
    }
  };

  const handleClickCapture = (event) => {
    if (!dragRef.current.moved) return;

    event.preventDefault();
    event.stopPropagation();

    dragRef.current.moved = false;
  };

  const handleViewAll = () => {
    if (onViewAll) {
      onViewAll();
      return;
    }

    trackRef.current?.scrollTo({
      left: trackRef.current.scrollWidth,
      behavior: "smooth",
    });
  };

  return (
    <section id="movies" className={styles.movies} aria-label={title}>
      <header className={styles.header}>
        <h2 className={styles.heading}>{title}</h2>

        <button
          className={styles.viewAll}
          type="button"
          onClick={handleViewAll}
        >
          <span>View all</span>
          <Chevron />
        </button>
      </header>

      {items.length === 0 ? (
        <p style={{ color: "#fff" }}>Азырынча кинолор жок.</p>
      ) : (
        <div className={styles.slider}>
          <button
            className={`${styles.arrow} ${styles.arrowPrevious} ${
              canScrollPrev ? styles.arrowVisible : ""
            }`}
            type="button"
            onClick={() => scrollByPage(-1)}
            aria-label="Scroll to previous movies"
            disabled={!canScrollPrev}
          >
            <Chevron direction="left" />
          </button>

          <div
            className={`${styles.track} ${isDragging ? styles.dragging : ""}`}
            ref={trackRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            onClickCapture={handleClickCapture}
            onDragStart={(event) => event.preventDefault()}
          >
            {items.map((movie, index) => (
              <MovieCard
                key={movie.id || movie.slug || index}
                movie={movie}
                onWatch={onWatch}
                index={index}
              />
            ))}
          </div>

          <button
            className={`${styles.arrow} ${styles.arrowNext} ${
              canScrollNext ? styles.arrowVisible : ""
            }`}
            type="button"
            onClick={() => scrollByPage(1)}
            aria-label="Scroll to next movies"
            disabled={!canScrollNext}
          >
            <Chevron />
          </button>
        </div>
      )}
    </section>
  );
}

export function MovieGrid({ title = "All Movies", items = MOVIES, onWatch }) {
  return (
    <section
      className={`${styles.movies} ${styles.catalog}`}
      aria-label={title}
    >
      <header className={styles.header}>
        <h1 className={styles.heading}>{title}</h1>
      </header>

      {items.length === 0 ? (
        <p style={{ color: "#fff" }}>Азырынча кинолор жок.</p>
      ) : (
        <div className={styles.movieGrid}>
          {items.map((movie, index) => (
            <MovieCard
              key={movie.id || movie.slug || index}
              movie={movie}
              onWatch={onWatch}
              index={index}
            />
          ))}
        </div>
      )}
    </section>
  );
}
