import { useSearchParams, useNavigate } from "react-router-dom";
import { useSearchMoviesQuery } from "../../shared/redux/movie/MovieApi";
import { useSearchSeriesQuery } from "../../shared/redux/movie/SeriesApi";
import { MovieGrid } from "../Movie/sections/movieCarusel/MovieCarusel";

function SearchPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const query = (searchParams.get("q") || "").trim();

  // Movies search
  const {
    data: moviesData,
    isLoading: moviesLoading,
    isError: moviesError,
  } = useSearchMoviesQuery(query, {
    skip: !query,
  });

  // Series search
  const {
    data: seriesData,
    isLoading: seriesLoading,
    isError: seriesError,
  } = useSearchSeriesQuery(query, {
    skip: !query,
  });

  const movies = moviesData?.items || [];

  // TVmaze search results
  const series = (seriesData || [])
    .filter((item) => item.show)
    .map(({ show }) => ({
      id: show.id,
      title: show.name,
      poster_url: show.image?.medium || show.image?.original || "",
      year: show.premiered?.slice(0, 4) || "",
      genres: show.genres || [],
      rating: show.rating?.average || null,
      description: show.summary || "",
      duration_min: show.runtime || show.averageRuntime || null,
    }));

  const isLoading = moviesLoading || seriesLoading;
  const hasResults = movies.length > 0 || series.length > 0;

  return (
    <main style={{ padding: "30px 0", color: "#fff" }}>
      <div className="container">
        <h2>Search Results: {query}</h2>

        {!query && <p>Enter a title to search.</p>}

        {isLoading && <p>Loading...</p>}

        {query && !isLoading && (
          <>
            {moviesError && <p>Movies search is temporarily unavailable.</p>}

            {seriesError && <p>Series search is temporarily unavailable.</p>}

            {movies.length > 0 && <MovieGrid title="Movies" items={movies} />}

            {series.length > 0 && (
              <MovieGrid
                title="Series"
                items={series}
                onWatch={(item) => navigate(`/series/details/${item.id}`)}
              />
            )}

            {!hasResults && !moviesError && !seriesError && (
              <div style={{ padding: "40px", textAlign: "center" }}>
                <h2>Nothing found</h2>
                <p>Try searching for another title.</p>
              </div>
            )}

            {!hasResults && (moviesError || seriesError) && (
              <p>Some search results could not be loaded.</p>
            )}
          </>
        )}
      </div>
    </main>
  );
}

export default SearchPage;
