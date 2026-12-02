import MovieSelect from "../../widgets/section3/section4";
import MoreMovies from "../../section5";
import styles from "./AllMovies.module.scss";

function AllMovies() {
  return (
    <div className={styles.pageBackground}>
      <MovieSelect showViewAll={false} compactBottom />
      <MoreMovies />
    </div>
  );
}

export default AllMovies;
