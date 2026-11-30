import { Routes, Route } from "react-router-dom";

import MainLayout from "../layout/MainLayout";

import Home from "../../pages/Home/Home";
import Login from "../../widgets/Auth/Login";
import Registration from "../../widgets/Auth/Registration";

function MainRouter() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
      </Route>

      <Route path="/login" element={<Login/>}/>
      <Route path="/registration" element={<Registration/>}/>
    </Routes>
  );
}

export default MainRouter;
