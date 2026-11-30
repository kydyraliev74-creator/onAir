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
    </div>
  );
}

export default Home;
