import MovieSelect from "../../widgets/section3/section4";
import MoreMovies from "../../section5";

function AllMovies() {
  return (
    <>
      <MovieSelect showViewAll={false} compactBottom />
      <MoreMovies />
    </>
  );
}

export default AllMovies;
