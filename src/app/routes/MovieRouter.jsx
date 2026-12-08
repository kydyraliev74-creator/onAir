import { useNavigate, useParams } from "react-router-dom";
import Movies from "../../pages/Movie/sections/movieCarusel/MovieCarusel";
import { useGetMoviesQuery } from "../../shared/redux/movie/MovieApi";

function MovieRouter() {
  const navigate = useNavigate();
  const { "*": genreSlug } = useParams();

  const selectedGenre = genreSlug ? genreSlug.split("/")[0] : "";

  const { data, isLoading, isError } = useGetMoviesQuery({
    genre: selectedGenre || undefined,
    page: 1,
    limit: 20,
  });

  const movies = data?.items || [];

  const genreTitle = selectedGenre
    ? selectedGenre
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ")
    : "Movies";

  if (isLoading) {
    return <p>Кинолор жүктөлүүдө...</p>;
  }

  if (isError) {
    return <p>Кинолорду жүктөөдө ката кетти.</p>;
  }

  return (
    <Movies
      title={genreTitle}
      items={movies}
      onViewAll={() => navigate("/movies/all")}
    />
  );
}

export default MovieRouter;
