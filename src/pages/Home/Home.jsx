import Reactgit add src/pages/Home/Home.jsx from "react";
import Header from "../../widgets/Header/Header";
import Footer from "../../widgets/Footer/Footer";
import Hero from "../Hero";
import { useNavigate } from "react-router-dom";
import Movies from "../../section2";
import Section2 from "../../section2";
import Section3 from "../../section3";
import Section4 from "../../section4";
import styles from "./Home.module.scss";

function Home() {
  return (
    <div className={styles.home}>
      <Section2 />
      <Section3 />
      <Section4 />
import React from "react";
import Hero from "../../widgets/hero/Hero";
import Channels from "../Channels/Channels";

function Home() {
  const navigate = useNavigate();

  return (
    <div>
      <Movies onViewAll={() => navigate("/movies/all")} />
      <Hero />
      <Channels />
    </div>
  );
}

export default Home;
