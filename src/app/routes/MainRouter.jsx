import { Routes, Route } from "react-router-dom";

import MainLayout from "../layout/MainLayout";

import Home from "../../pages/Home/Home";
import AllMovies from "../../pages/Movie/AllMovies";
import MovieRouter from "./MovieRouter";
import SeriesRouter from "./SeriesRouter";
import Login from "../../widgets/Auth/Login";
import Registration from "../../widgets/Auth/Registration";

function MainRouter() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/movies" element={<MovieRouter />} />
        <Route path="/movies/all" element={<AllMovies />} />
        <Route path="/series" element={<SeriesRouter />} />

        {/* Movies: /movies жана жанр боюнча /movies/action */}
        <Route path="/movies" element={<Movie />} />
        <Route path="/movies/:genre" element={<Movie />} />

        {/* башка барактар даяр болгондо ушундай кошосуз:
        <Route path="/series" element={<Series />} />
        <Route path="/series/:genre" element={<Series />} />
        <Route path="/channels" element={<Channels />} />
        <Route path="/channels/:category" element={<Channels />} />
        <Route path="/music" element={<Music />} />
        <Route path="/music/:genre" element={<Music />} />
        <Route path="/games" element={<Games />} />
        */}

        {/* жок барак */}
        <Route path="*" element={<Home />} />
      </Route>

      <Route path="/login" element={<Login/>}/>
      <Route path="/registration" element={<Registration/>}/>
    </Routes>
  );
}

export default MainRouter;