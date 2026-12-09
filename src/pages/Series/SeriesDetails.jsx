import { useParams } from "react-router-dom";
import { useState } from "react";
import {
  useGetSeriesDetailsQuery,
  useGetSeriesSeasonsQuery,
  useGetSeasonEpisodesQuery,
} from "./../../shared/redux/movie/SeriesApi";
import styles from "./SeriesDetails.module.scss";

function cleanText(html = "") {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function SeriesDetails() {
  const { id } = useParams();
  const [selectedSeason, setSelectedSeason] = useState(null);

  const {
    data: show,
    isLoading: showLoading,
    isError: showError,
  } = useGetSeriesDetailsQuery(id);

  const { data: seasons = [], isLoading: seasonsLoading } =
    useGetSeriesSeasonsQuery(id);

  const activeSeason = seasons.some((season) => season.id === selectedSeason)
    ? selectedSeason
    : seasons[0]?.id;

  const { data: episodes = [], isLoading: episodesLoading } =
    useGetSeasonEpisodesQuery(activeSeason, {
      skip: !activeSeason,
    });

  if (showLoading) {
    return (
      <main className={styles.main}>
        <div className="container">
          <h2>Сериал жүктөлүүдө...</h2>
        </div>
      </main>
    );
  }

  if (showError || !show) {
    return (
      <main className={styles.main}>
        <div className="container">
          <h2>Series not found</h2>
        </div>
      </main>
    );
  }

  const poster = show.image?.original || show.image?.medium || "";

  const year = show.premiered?.slice(0, 4);
  const genres = show.genres?.join(", ");
  const description = cleanText(show.summary);

  return (
    <main className={styles.main}>
      <section
        className={styles.hero}
        style={
          poster
            ? {
                backgroundImage: `linear-gradient(90deg, rgba(0,0,0,.9), rgba(0,0,0,.3)), url("${poster}")`,
              }
            : undefined
        }
      >
        <div className="container">
          <div className={styles.info}>
            <h1>{show.name}</h1>

            <h4>
              {[year, show.runtime ? `${show.runtime} мин` : null, genres]
                .filter(Boolean)
                .join(" | ")}
            </h4>

            <p>{description || "Сериал тууралуу маалымат жок."}</p>

            <span className={styles.status}>{show.status || ""}</span>
          </div>
        </div>
      </section>

      <section className={styles.seasons}>
        <div className="container">
          <h2>Seasons</h2>

          {seasonsLoading && <p>Сезондор жүктөлүүдө...</p>}

          {!seasonsLoading && seasons.length > 0 && (
            <div className={styles.seasonButtons}>
              {seasons.map((season) => (
                <button
                  key={season.id}
                  type="button"
                  className={activeSeason === season.id ? styles.active : ""}
                  onClick={() => setSelectedSeason(season.id)}
                >
                  Season {season.number}
                </button>
              ))}
            </div>
          )}

          {!seasonsLoading && seasons.length === 0 && (
            <p>Сезондор табылган жок.</p>
          )}

          <h2 className={styles.episodesTitle}>Episodes</h2>

          {episodesLoading && <p>Эпизоддор жүктөлүүдө...</p>}

          {!episodesLoading && episodes.length > 0 && (
            <div className={styles.episodeList}>
              {episodes.map((episode) => (
                <article className={styles.episode} key={episode.id}>
                  <div className={styles.episodeImage}>
                    {episode.image?.medium ? (
                      <img src={episode.image.medium} alt={episode.name} />
                    ) : (
                      <div className={styles.noImage}>No image</div>
                    )}
                  </div>

                  <div className={styles.episodeInfo}>
                    <h3>
                      {episode.number ? `Episode ${episode.number}: ` : ""}
                      {episode.name}
                    </h3>

                    <p>{cleanText(episode.summary) || "Маалымат жок."}</p>

                    <span>
                      {episode.airdate || "Дата белгисиз"}
                      {episode.runtime ? ` • ${episode.runtime} мин` : ""}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}

          {!episodesLoading && activeSeason && episodes.length === 0 && (
            <p>Бул сезондо эпизоддор табылган жок.</p>
          )}
        </div>
      </section>
    </main>
  );
}

export default SeriesDetails;
