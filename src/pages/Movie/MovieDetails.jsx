import Stil from "./MovieDetails.module.scss";

function moviedetails() {
  return (
    <div>
      <div className={Stil.mainsct}>
        <section className={Stil.sct1}>
          <div className="container">
            <div className={Stil.text}>
              <h1>Inception</h1>
              <h6>Sci-Fi Thriller 2010 | Channel 34 </h6>
              <h4>
                Cobb steals information from his targets <br />
                by entering their dreams. Saito offers to <br />
                wipe cleaan Cobb's criminal history as <br /> payment for
                performing an inception on <br /> his sick competitor's son.
              </h4>
              <button>Watch Now</button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default moviedetails;
