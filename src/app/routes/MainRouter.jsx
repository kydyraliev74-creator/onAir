import { Routes, Route } from "react-router-dom";

import MainLayout from "../layout/MainLayout";

import Home from "../../pages/Home/Home";
import Channels from "../../pages/Channels/Channels";
import NewChannels from "../../pages/Channels/NewChannels";

import AllMovies from "../../pages/Movie/sections/allMovie/AllMovies";
import MovieDetails from "../../pages/Movie/sections/Moviedetails/MovieDetails";
import MovieRouter from "./MovieRouter";
import SeriesRouter from "./SeriesRouter";
import AllGames from "../../pages/Home/sections/GamesAll";

import Login from "../../widgets/Auth/Login";
import Registration from "../../widgets/Auth/Registration";
import SearchPage from "../../pages/search/SearchPage";

function MainRouter() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<SearchPage />} />
        {/* Movies */}
        <Route path="/movies/*" element={<MovieRouter />} />
        <Route path="/movies/all" element={<AllMovies />} />
        <Route path="/movies/details" element={<MovieDetails />} />
        <Route path="/movies/details/:id" element={<MovieDetails />} />
        {/* Series */}
        <Route path="/series/*" element={<SeriesRouter />} />

        {/* Channels */}
        <Route path="/channels" element={<Channels />} />
        <Route path="/channels/new" element={<NewChannels variant="all" />} />
        <Route path="/games" element={<AllGames />} />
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
