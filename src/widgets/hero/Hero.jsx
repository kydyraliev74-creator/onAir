import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCreative } from "swiper/modules";
import { MdChevronLeft, MdChevronRight } from "react-icons/md";

import "swiper/css";
import "swiper/css/effect-creative";

import style from "../hero/Hero.module.scss";
import { useGetMoviesQuery } from "../../shared/redux/movie/MovieApi";

const SHAPE =
  "M 74 64 L 292 183 Q 345 212 292 241 L 74 361 Q 30 385 30 335 L 30 90 Q 30 40 74 64 Z";

function Hero() {
  const [swiper, setSwiper] = useState(null);
  const [active, setActive] = useState(0);

  const { data, isLoading, isError } = useGetMoviesQuery({
    page: 1,
    limit: 4,
    sort: "new",
  });

  const slides = (data?.items || []).filter(
    (movie) =>
      movie.poster_url || movie.poster || movie.thumbnail || movie.image,
  );

  const renderControls = (className) => (
    <div className={`${style.controls} ${className}`}>
      <button
        type="button"
        onClick={() => swiper?.slidePrev()}
        aria-label="Previous slide"
        disabled={slides.length < 2}
      >
        <MdChevronLeft />
      </button>

      <div className={style.dots}>
        {slides.map((_, index) => (
          <span
            key={index}
            className={`${style.dot} ${
              index === active ? style.dotActive : ""
            }`}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={() => swiper?.slideNext()}
        aria-label="Next slide"
        disabled={slides.length < 2}
      >
        <MdChevronRight />
      </button>
    </div>
  );

  return (
    <section className={style.hero}>
      <div className={style.heroBlock}>
        <div className={style.heroContent}>
          <h1 className={style.heroTitle}>
            Dive into a <b>universe</b> of un-ending content and channels
          </h1>

          <button type="button" className={style.heroButton}>
            Start FREE trial
          </button>

          {renderControls(style.controlsMobile)}
        </div>

        <div className={style.Hero_carusel}>
          {isLoading ? (
            <p style={{ color: "#fff" }}>Loading...</p>
          ) : isError ? (
            <p style={{ color: "#fff" }}>Кинолор жүктөлгөн жок.</p>
          ) : slides.length === 0 ? (
            <p style={{ color: "#fff" }}>Азырынча кино жок.</p>
          ) : (
            <Swiper
              modules={[EffectCreative]}
              effect="creative"
              centeredSlides
              slidesPerView={1}
              grabCursor
              speed={700}
              loop={slides.length > 1}
              loopAdditionalSlides={2}
              watchSlidesProgress
              creativeEffect={{
                limitProgress: 2,
                perspective: true,
                prev: {
                  translate: ["-40%", 18, -120],
                  rotate: [0, 0, -4],
                  scale: 0.9,
                  opacity: 1,
                  shadow: false,
                },
                next: {
                  translate: ["100%", 0, -300],
                  opacity: 0,
                },
              }}
              onSwiper={setSwiper}
              onSlideChange={(s) => setActive(s.realIndex)}
              className={style.swiper}
            >
              {slides.map((movie, index) => {
                const src =
                  movie.poster_url ||
                  movie.poster ||
                  movie.thumbnail ||
                  movie.image;

                return (
                  <SwiperSlide
                    key={movie.id || movie.slug || index}
                    className={style.slide}
                  >
                    <div className={style.card}>
                      <svg
                        className={style.cardShape}
                        viewBox="0 0 365 425"
                        preserveAspectRatio="none"
                      >
                        <defs>
                          <clipPath id={`shape-${index}`}>
                            <path d={SHAPE} />
                          </clipPath>

                          <linearGradient
                            id={`tint-${index}`}
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                          >
                            <stop
                              offset="0%"
                              stopColor="#ff2b6a"
                              stopOpacity="0.25"
                            />
                            <stop
                              offset="55%"
                              stopColor="#c0158f"
                              stopOpacity="0.3"
                            />
                            <stop
                              offset="100%"
                              stopColor="#e020d0"
                              stopOpacity="0.7"
                            />
                          </linearGradient>

                          <linearGradient
                            id={`rim-${index}`}
                            x1="0"
                            y1="1"
                            x2="1"
                            y2="0"
                          >
                            <stop offset="0%" stopColor="#6a2bff" />
                            <stop offset="55%" stopColor="#ff2bd6" />
                            <stop offset="100%" stopColor="#ffb8f2" />
                          </linearGradient>

                          <linearGradient
                            id={`gloss-${index}`}
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                          >
                            <stop
                              offset="0%"
                              stopColor="#fff"
                              stopOpacity="0.7"
                            />
                            <stop
                              offset="100%"
                              stopColor="#fff"
                              stopOpacity="0.08"
                            />
                          </linearGradient>

                          <filter
                            id={`soft-${index}`}
                            x="-30%"
                            y="-30%"
                            width="160%"
                            height="160%"
                          >
                            <feGaussianBlur stdDeviation="9" />
                          </filter>

                          <filter
                            id={`soft2-${index}`}
                            x="-30%"
                            y="-30%"
                            width="160%"
                            height="160%"
                          >
                            <feGaussianBlur stdDeviation="3" />
                          </filter>
                        </defs>

                        <path
                          d={SHAPE}
                          fill="none"
                          stroke={`url(#rim-${index})`}
                          strokeWidth="8"
                          filter={`url(#soft-${index})`}
                          opacity="0.9"
                        />

                        <g clipPath={`url(#shape-${index})`}>
                          <image
                            href={src}
                            width="365"
                            height="425"
                            preserveAspectRatio="xMidYMid slice"
                          />

                          <rect
                            className={style.tint}
                            width="365"
                            height="425"
                            fill={`url(#tint-${index})`}
                          />

                          <path
                            d={SHAPE}
                            fill="none"
                            stroke={`url(#rim-${index})`}
                            strokeWidth="34"
                            filter={`url(#soft-${index})`}
                            opacity="0.85"
                          />

                          <ellipse
                            cx="150"
                            cy="105"
                            rx="115"
                            ry="16"
                            fill={`url(#gloss-${index})`}
                            transform="rotate(28 150 105)"
                            filter={`url(#soft2-${index})`}
                          />

                          <ellipse
                            cx="150"
                            cy="318"
                            rx="100"
                            ry="8"
                            fill="#fff"
                            opacity="0.25"
                            transform="rotate(-28 150 318)"
                            filter={`url(#soft2-${index})`}
                          />
                        </g>

                        <path
                          d={SHAPE}
                          fill="none"
                          stroke="rgba(255,255,255,0.7)"
                          strokeWidth="1.5"
                        />
                      </svg>
                    </div>
                  </SwiperSlide>
                );
              })}
            </Swiper>
          )}

          <span className={`${style.orb} ${style.orb1}`} />
          <span className={`${style.orb} ${style.orb2}`} />
          <span className={`${style.orb} ${style.orb3}`} />
          <span className={`${style.spark} ${style.spark1}`} />
          <span className={`${style.spark} ${style.spark2}`} />
          <span className={style.redBall} />

          {renderControls(style.controlsDesktop)}
        </div>
      </div>
    </section>
  );
}

export default Hero;
