import { Routes, Route } from "react-router-dom";

import MainLayout from "../layout/MainLayout";

import Home from "../../pages/Home/Home";
import AllMovies from "../../pages/Movie/AllMovies";
import MovieRouter from "./MovieRouter";
import SeriesRouter from "./SeriesRouter";

function MainRouter() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/movies" element={<MovieRouter />} />
        <Route path="/movies/all" element={<AllMovies />} />
        <Route path="/series" element={<SeriesRouter />} />
      </Route>
    </Routes>
  );
}

export default MainRouter;
