import React from "react";
import Header from "../../widgets/Header/Header";
import Footer from "../../widgets/Footer/Footer";
import Hero from "../../widgets/hero/Hero";
import Hero from "../../widgets/hero/Hero";
import RecommendedChannels from "../Movie/RecommendedChannels";

function Home() {
  return (
    <div>
      <Hero />
      <Footer/>
      <RecommendedChannels />
    </div>
  );
}

export default Home;
