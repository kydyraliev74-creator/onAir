import { Routes, Route } from "react-router-dom";

import MainLayout from "../layout/MainLayout";

import Home from "../../pages/Home/Home";
import Channels from "../../pages/Channels/Channels";
import NewChannels from "../../pages/Channels/NewChannels";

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

        {/* Movies */}
        <Route path="/movies/*" element={<MovieRouter />} />
        <Route path="/movies/all" element={<AllMovies />} />

        {/* Series */}
        <Route path="/series/*" element={<SeriesRouter />} />

        {/* Channels */}
        <Route path="/channels" element={<Channels />} />
        <Route path="/channels/new" element={<NewChannels variant="all" />} />

        {/* 404 */}
        <Route path="*" element={<Home />} />
      </Route>

      {/* Auth */}
      <Route path="/login" element={<Login />} />
      <Route path="/registration" element={<Registration />} />
    </Routes>
  );
}

export default MainRouter;
