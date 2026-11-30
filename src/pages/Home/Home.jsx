import { useNavigate } from "react-router-dom";
import Movies from "../../section2";

function Home() {
  const navigate = useNavigate();

  return (
    <div>
      <Movies onViewAll={() => navigate("/movies/all")} />
    </div>
  );
}

export default Home;
