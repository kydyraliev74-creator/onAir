
import { useGetMoviesQuery } from "../../../../shared/redux/movie/MovieApi";
import { MovieGrid } from "../movieCarusel/MovieCarusel";
import styles from "./AllMovies.module.scss";

function AllMovies() {
  const {
    data,
    isLoading,
    isError,
    error,
    isFetching,
  } = useGetMoviesQuery({
    page: 1,
    limit: 20,
  });

  const movies = data?.items || [];

  if (isLoading) {
    return (
      <div className={styles.pageBackground}>
        <p style={{ color: "#fff", padding: "30px" }}>
          Loading movies...
        </p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className={styles.pageBackground}>
        <p style={{ color: "red", padding: "30px" }}>
          Error:{" "}
          {error?.data?.error ||
            error?.error ||
            "Failed to load movies"}
        </p>
      </div>
    );
  }

  return (
    <div className={styles.pageBackground}>
      {isFetching && (
        <p style={{ color: "#fff", padding: "15px 30px" }}>
          Updating movies...
        </p>
      )}

      {movies.length > 0 ? (
        <MovieGrid
          title="All Movies"
          items={movies}
        />
      ) : (
        <p style={{ color: "#fff", padding: "30px" }}>
          No movies available.
        </p>
      )}
    </div>
  );
}

export default AllMovies;
