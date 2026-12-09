import { useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { MovieGrid } from "../../pages/Movie/sections/movieCarusel/MovieCarusel";
import { useGetSeriesQuery } from "../../shared/redux/movie/SeriesApi";

function SeriesRouter() {
  const { "*": genreSlug } = useParams();
  const navigate = useNavigate();

  const selectedGenre = genreSlug ? genreSlug.split("/")[0] : "";

  const {
    data: seriesData = [],
    isLoading,
    isError,
  } = useGetSeriesQuery({ page: 0 });

  const slugify = (text = "") =>
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

  const series = useMemo(() => {
    return seriesData.map((item) => ({
      id: item.id,
      title: item.name,
      poster_url: item.image?.medium || item.image?.original || null,
      backdrop_url: item.image?.original || null,
      year: item.premiered?.slice(0, 4) || "",
      genres: item.genres || [],
      rating: item.rating?.average || null,
      description: item.summary || "",
      runtime: item.runtime,
      status: item.status,
    }));
  }, [seriesData]);

  const filteredSeries = selectedGenre
    ? series.filter((item) =>
        item.genres.some((genre) => slugify(genre) === selectedGenre),
      )
    : series;

  const genreTitle = selectedGenre
    ? selectedGenre
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ")
    : "Series";

  if (isLoading) {
    return <p style={{ color: "white" }}>Сериалдар жүктөлүүдө...</p>;
  }

  if (isError) {
    return <p style={{ color: "white" }}>Сериалдарды жүктөөдө ката кетти.</p>;
  }

  return (
    <MovieGrid
      title={genreTitle}
      items={filteredSeries}
      onWatch={(item) => navigate(`/series/details/${item.id}`)}
    />
  );
}

export default SeriesRouter;
