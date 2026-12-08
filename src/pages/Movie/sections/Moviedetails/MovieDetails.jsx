import { useParams } from "react-router-dom";
import Stil from "./MovieDetails.module.scss";
import Movies from "../movieCarusel/MovieCarusel";
import { MOVIES } from "../../../../shared/data/movies";

function MovieDetails() {
  const { id } = useParams();

  const movie = MOVIES.find((item) => String(item.id) === id);

  if (!movie) {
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

  return (
    <main className={Stil.mainsct}>
      <section
        className={Stil.sct1}
        style={
          movie.poster
            ? {
                backgroundImage: `linear-gradient(90deg, rgba(0,0,0,.8), rgba(0,0,0,.2)), url("${movie.poster}")`,
              }
            : undefined
        }
      >
        <div className="container">
          <div className={Stil.text}>
            <h1>{movie.title}</h1>

            <h6>{movie.meta?.join(" | ") || "Movie"}</h6>

            <p>
              {movie.description ||
                `Discover ${movie.title} and enjoy watching this movie.`}
            </p>

            <button type="button">Watch Now</button>
          </div>
        </div>
      </section>

      <section className={Stil.movieRow}>
        <div className="container">
          <Movies title="More Movies" />
        </div>
      </section>
    </main>
  );
}

export default MovieDetails;
