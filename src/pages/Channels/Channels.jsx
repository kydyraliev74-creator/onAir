import { Link } from "react-router-dom";
import NewChannels from "./NewChannels";
import RecommendedChannels from "./RecommendedChannels";
import style from "./Channels.module.scss";

const Channels = () => {
  return (
    <>
      <RecommendedChannels />

      <section className={style.newSection}>
        <div className={style.sectionHead}>
          <h1>New Channels</h1>

          <Link to="/channels/new" className={style.viewAll}>
            View all →
          </Link>
        </div>

        <NewChannels />
      </section>
    </>
  );
};

export default Channels;
