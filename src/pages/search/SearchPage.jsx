import { useSearchParams } from "react-router-dom";
import { useSearchMoviesQuery } from "../../shared/redux/movie/MovieApi";
import { MovieGrid } from "../Movie/sections/movieCarusel/MovieCarusel";

function SearchPage() {
  const [searchParams] = useSearchParams();

  const query = (searchParams.get("q") || "").trim();

  const { data, isLoading, isError, error } = useSearchMoviesQuery(query, {
    skip: !query,
  });

  const results = data?.items || [];

  return (
    <main style={{ padding: "30px 0", color: "#fff" }}>
      <div className="container">
        <h2>Search Results: {query}</h2>

        {!query && <p>Enter a movie title to search.</p>}

        {isLoading && <p>Loading...</p>}

        {isError && (
          <pre style={{ color: "red", whiteSpace: "pre-wrap" }}>
            {JSON.stringify(error, null, 2)}
          </pre>
        )}

        {!isLoading && !isError && results.length > 0 && (
          <MovieGrid title="Search Results" items={results} />
        )}

        {!isLoading && !isError && query && results.length === 0 && (
          <div style={{ padding: "40px", textAlign: "center" }}>
            <h2>No movies found</h2>
            <p>Try searching for another movie.</p>
          </div>
        )}
      </div>
    </main>
  );
}

export default SearchPage;
