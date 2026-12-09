import { useParams } from "react-router-dom";
import Stil from "./MovieDetails.module.scss";
import Movies from "../movieCarusel/MovieCarusel";
import {
  useGetMovieByIdQuery,
  useViewMovieMutation,
} from "../../../../shared/redux/movie/MovieApi";

function MovieDetails() {
  const { id } = useParams();

  const { data, isLoading, isError } = useGetMovieByIdQuery(id);

  const [viewMovie] = useViewMovieMutation();

  // Backend movie объектти түз же { movie: ... } түрүндө кайтарышы мүмкүн
  const movie = data?.movie || data?.item || data;

  if (isLoading) {
    return (
      <main className={Stil.mainsct}>
        <div className="container">
          <h2 style={{ color: "white", padding: "100px 0" }}>
            Кино жүктөлүүдө...
          </h2>
        </div>
      </main>
    );
  }

  if (isError || !movie?.id) {
    return (
      <main className={Stil.mainsct}>
        <div className="container">
          <h2 style={{ color: "white", padding: "100px 0" }}>
            Movie not found
          </h2>
        </div>
      </main>
    );
  }

  const poster = movie.poster_url || movie.poster;
  const backdrop = movie.backdrop_url || poster;
  const genres = movie.genres?.map((genre) => genre.name).join(", ");

  const handleWatch = () => {
    if (movie.id) {
      viewMovie(movie.id);
    }

    document
      .getElementById("movie-player")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className={Stil.mainsct}>
      <section
        className={Stil.sct1}
        style={
          backdrop
            ? {
                backgroundImage: `linear-gradient(90deg, rgba(0,0,0,.8), rgba(0,0,0,.2)), url("${backdrop}")`,
              }
            : undefined
        }
      >
        <div className="container">
          <div className={Stil.text}>
            <h1>{movie.title}</h1>

            <h6>
              {[
                movie.year,
                movie.duration_min ? `${movie.duration_min} мин` : null,
                movie.age_rating,
                genres,
              ]
                .filter(Boolean)
                .join(" | ") || "Movie"}
            </h6>

            <p>
              {movie.description ||
                `Discover ${movie.title} and enjoy watching this movie.`}
            </p>

            {movie.video_url && (
              <button type="button" onClick={handleWatch}>
                Watch Now
              </button>
            )}
          </div>
        </div>
      </section>

      {movie.video_url && (
        <section id="movie-player" className={Stil.movieRow}>
          <div className="container">
            <video
              key={movie.video_url}
              controls
              playsInline
              preload="auto"
              poster={poster}
              onError={(e) => {
                console.error("Video error:", e.currentTarget.error);
                console.log("Video URL:", movie.video_url);
              }}
              style={{
                width: "100%",
                maxHeight: "650px",
                background: "#000",
                borderRadius: "12px",
              }}
            >
              <source src={movie.video_url} type="video/mp4" />
              Браузер видеону ойното албай жатат.
            </video>
          </div>
        </section>
      )}

      <section className={Stil.movieRow}>
        <div className="container">
          <Movies title="More Movies" />
        </div>
      </section>
    </main>
  );
}

export default MovieDetails;
