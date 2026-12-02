import { useNavigate } from "react-router-dom";
import Movies from "../../section2";

function MovieRouter() {
  const navigate = useNavigate();

  return <Movies onViewAll={() => navigate("/movies/all")} />;
}

export default MovieRouter;
