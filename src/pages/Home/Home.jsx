
import { useNavigate } from "react-router-dom";

import Hero from "../../widgets/hero/Hero";
import Channels from "../Channels/Channels";
import Movies from "../Movie/sections/movieCarusel/MovieCarusel";
import Games from "./sections/Games";

import styles from "./Home.module.scss";
import PopularMovie from "./../Movie/sections/popularMovie/PopularMovie";

import { useGetMoviesQuery } from "../../shared/redux/movie/MovieApi";

function Home() {
  const navigate = useNavigate();

  const {
    data,
    isLoading,
    isError,
  } = useGetMoviesQuery({
    page: 1,
    limit: 10,
    sort: "new",
  });

  const movies = data?.items || [];

  return (
    <div className={styles.home}>
      <Hero />

      <Channels />

      {isLoading ? (
        <p style={{ color: "#fff" }}>
          Loading movies...
        </p>
      ) : isError ? (
        <p style={{ color: "#fff" }}>
          Movies жүктөлгөн жок.
        </p>
      ) : (
        <Movies
          items={movies}
          onViewAll={() => navigate("/movies/all")}
        />
      )}

      <PopularMovie />

      <Games />
    </div>
  );
}

export default Home;
