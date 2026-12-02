import { useNavigate } from "react-router-dom";

import Hero from "../../widgets/hero/Hero";
import Channels from "../Channels/Channels";

import Movies from "../../section2";
import Section3 from "../../section3";
import Section4 from "../../section4";

import styles from "./Home.module.scss";

function Home() {
  const navigate = useNavigate();

  return (
    <div className={styles.home}>
      <Hero />
      <Channels />
      <Movies onViewAll={() => navigate("/movies/all")} />
      <Section3 />
      <Section4 />
    </div>
  );
}

export default Home;
