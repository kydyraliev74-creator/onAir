import { Routes, Route } from "react-router-dom";

import MainLayout from "../layout/MainLayout";

import Home from "../../pages/Home/Home";
import Movie from "../../pages/Movie/Movie";
import Channels from "../../pages/Channels/Channels";
import NewChannels from "../../pages/Channels/NewChannels";

import Login from "../../widgets/Auth/Login";
import Registration from "../../widgets/Auth/Registration";

function MainRouter() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />

        {/* Movies */}
        <Route path="/movies" element={<Movie />} />
        <Route path="/movies/:genre" element={<Movie />} />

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
