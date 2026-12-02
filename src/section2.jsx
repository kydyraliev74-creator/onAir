import { useCallback, useEffect, useRef, useState } from 'react'
import styles from './section2.module.scss'
import { MOVIES } from './shared/data/movies'

function Chevron({ direction = 'right' }) {
  return (
    <svg
      className={`${styles.chevron} ${direction === 'left' ? styles.chevronLeft : ''}`}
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
  )
}

export function MovieCard({ movie, onWatch, index = 0 }) {
  const cardRef = useRef(null)
  const [isRevealed, setIsRevealed] = useState(
    () => typeof window === 'undefined' || !('IntersectionObserver' in window),
  )

  useEffect(() => {
    const card = cardRef.current
    if (!card) return undefined

    if (!('IntersectionObserver' in window)) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setIsRevealed(true)
        observer.unobserve(entry.target)
      },
      { threshold: 0.15 },
    )
    observer.observe(card)

    return () => observer.disconnect()
  }, [])

  return (
    <article
      ref={cardRef}
      className={`${styles.card} ${isRevealed ? styles.revealed : ''}`}
      style={{ '--reveal-delay': `${Math.min(index, 7) * 65}ms` }}
      aria-label={movie.title}
    >
      <div className={styles.cardSurface}>
        {movie.poster ? (
          <img
            className={styles.posterImage}
            src={movie.poster}
            alt={`${movie.title} poster`}
            loading="lazy"
            draggable="false"
          />
        ) : (
          <div
            className={styles.posterArtwork}
            style={{
              '--poster-color': movie.color,
              '--poster-accent': movie.accent,
            }}
            aria-hidden="true"
          >
            <span className={styles.artTitle}>{movie.title}</span>
          </div>
        )}
        <div className={styles.shade} />
        <div className={styles.info}>
          <h3 className={styles.cardTitle}>{movie.title}</h3>
          {movie.meta?.length > 0 && (
            <p className={styles.meta}>
              {movie.meta.map((item, index) => (
                <span className={styles.metaItem} key={item}>
                  {index > 0 && <i className={styles.separator} aria-hidden="true" />}
                  {item}
                </span>
              ))}
            </p>
          )}
          <button
            className={styles.watchButton}
            type="button"
            onClick={() => onWatch?.(movie)}
            aria-label={`Watch ${movie.title}`}
          >
            Watch Now
          </button>
        </div>
      </div>
    </article>
  )
}

export default function Movies({ title = 'Movies', items = MOVIES, onViewAll, onWatch }) {
  const trackRef = useRef(null)
  const dragRef = useRef({ active: false, moved: false, startX: 0, startLeft: 0 })
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)
  const [isDragging, setIsDragging] = useState(false)

  const updateArrows = useCallback(() => {
    const track = trackRef.current
    if (!track) return

    setCanScrollPrev(track.scrollLeft > 4)
    setCanScrollNext(track.scrollLeft + track.clientWidth < track.scrollWidth - 4)
  }, [])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return undefined

    updateArrows()
    let frame = 0
    const scheduleArrowUpdate = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(updateArrows)
    }

    track.addEventListener('scroll', scheduleArrowUpdate, { passive: true })
    window.addEventListener('resize', scheduleArrowUpdate)
    const resizeObserver = new ResizeObserver(scheduleArrowUpdate)
    resizeObserver.observe(track)

    return () => {
      cancelAnimationFrame(frame)
      track.removeEventListener('scroll', scheduleArrowUpdate)
      window.removeEventListener('resize', scheduleArrowUpdate)
      resizeObserver.disconnect()
    }
  }, [items.length, updateArrows])

  const scrollByPage = (direction) => {
    const track = trackRef.current
    if (!track) return
    track.scrollBy({ left: direction * track.clientWidth * 0.78, behavior: 'smooth' })
  }

  const handlePointerDown = (event) => {
    if (event.pointerType !== 'mouse' || event.button !== 0 || event.target.closest?.('button')) return
    const track = trackRef.current
    if (!track) return

    dragRef.current = {
      active: true,
      moved: false,
      startX: event.clientX,
      startLeft: track.scrollLeft,
    }
  }

  const handlePointerMove = (event) => {
    const drag = dragRef.current
    const track = trackRef.current
    if (!drag.active || !track) return

    const distance = event.clientX - drag.startX
    if (!drag.moved && Math.abs(distance) > 6) {
      drag.moved = true
      setIsDragging(true)
      track.setPointerCapture(event.pointerId)
    }
    if (drag.moved) track.scrollLeft = drag.startLeft - distance
  }

  const handlePointerEnd = (event) => {
    const drag = dragRef.current
    if (!drag.active) return

    drag.active = false
    if (drag.moved) {
      const track = trackRef.current
      if (track?.hasPointerCapture(event.pointerId)) track.releasePointerCapture(event.pointerId)
      setIsDragging(false)
    }
  }

  const handleClickCapture = (event) => {
    if (!dragRef.current.moved) return
    event.preventDefault()
    event.stopPropagation()
    dragRef.current.moved = false
  }

  const handleViewAll = () => {
    if (onViewAll) {
      onViewAll()
      return
    }
    trackRef.current?.scrollTo({ left: trackRef.current.scrollWidth, behavior: 'smooth' })
  }

  return (
    <section id="movies" className={styles.movies} aria-label={title}>
      <header className={styles.header}>
        <h2 className={styles.heading}>{title}</h2>
        <button className={styles.viewAll} type="button" onClick={handleViewAll}>
          <span>View all</span>
          <Chevron />
        </button>
      </header>

      <div className={styles.slider}>
        <button
          className={`${styles.arrow} ${styles.arrowPrevious} ${canScrollPrev ? styles.arrowVisible : ''}`}
          type="button"
          onClick={() => scrollByPage(-1)}
          aria-label="Scroll to previous movies"
          disabled={!canScrollPrev}
        >
          <Chevron direction="left" />
        </button>

        <div
          className={`${styles.track} ${isDragging ? styles.dragging : ''}`}
          ref={trackRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          onClickCapture={handleClickCapture}
          onDragStart={(event) => event.preventDefault()}
        >
          {items.map((movie, index) => (
            <MovieCard key={movie.id} movie={movie} onWatch={onWatch} index={index} />
          ))}
        </div>

        <button
          className={`${styles.arrow} ${styles.arrowNext} ${canScrollNext ? styles.arrowVisible : ''}`}
          type="button"
          onClick={() => scrollByPage(1)}
          aria-label="Scroll to next movies"
          disabled={!canScrollNext}
        >
          <Chevron />
        </button>
      </div>
    </section>
  )
}

export function MovieGrid({ title = 'All Movies', items = MOVIES, onWatch }) {
  return (
    <section className={`${styles.movies} ${styles.catalog}`} aria-label={title}>
      <header className={styles.header}>
        <h1 className={styles.heading}>{title}</h1>
      </header>
      <div className={styles.movieGrid}>
        {items.map((movie, index) => (
          <MovieCard key={movie.id} movie={movie} onWatch={onWatch} index={index} />
        ))}
      </div>
    </section>
  )
}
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
