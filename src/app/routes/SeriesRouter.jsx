import { MovieGrid } from "../../section2";
import { SERIES } from "../../shared/data/series";

function SeriesRouter() {
  return <MovieGrid title="Series" items={SERIES} />;
}

export default SeriesRouter;
