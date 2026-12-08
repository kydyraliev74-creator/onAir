import { useParams } from "react-router-dom";
import { MovieGrid } from "../../pages/Movie/sections/movieCarusel/MovieCarusel";
import { SERIES } from "../../shared/data/series";

function SeriesRouter() {
  const { "*": genreSlug } = useParams();

  const slugify = (text) =>
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

  const selectedGenre = genreSlug ? genreSlug.split("/")[0] : "";

  const filteredSeries = selectedGenre
    ? SERIES.filter((series) =>
        series.genre?.some((genre) => slugify(genre) === selectedGenre),
      )
    : SERIES;

  const genreTitle = selectedGenre
    ? selectedGenre
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ")
    : "Series";

  return <MovieGrid title={genreTitle} items={filteredSeries} />;
}

export default SeriesRouter;
