import style from './footer.module.scss'
import onr from '../../shared/assets/group.png'
import img from '../../shared/assets/facebook.png'
import inst from '../../shared/assets/instagramm.png'
import twt from '../../shared/assets/twitter.png'
import ytb from '../../shared/assets/youtube.png'
import plm from '../../shared/assets/googleplay.webp'
import aple from '../../shared/assets/aple.png'
import { SERIES } from '../../shared/data/series'


import React from "react";
import style from "./footer.module.scss";
import onr from "../../shared/assets/group.png";
import img from "../../shared/assets/facebook.png";
import inst from "../../shared/assets/instagramm.png";
import twt from "../../shared/assets/twitter.png";
import ytb from "../../shared/assets/youtube.png";
import plm from "../../shared/assets/googleplay.webp";
import aple from "../../shared/assets/aple.png";

function Footer() {
  return (
    <div className='container'>
      <div className={style.columb}>
       {/* footer */}
       <div className={style.footdis}>
        <h2><img src={onr} alt="" /></h2>
        <h4>Hot Africa, we offer original, exclusive <br />and premium stories. Everything you <br /> want to watch, anytime, anywhere and <br /> as much.</h4>
        <div className={style.stb}>
        <button className={style.storebtn}>
          <img src={aple} alt="" />
          <div className={style.plmtext}>
            <h4>Download on the</h4>
            <h1>App Store</h1>
        {/* footer */}
        <div className={style.footdis}>
          <h2>
            <img src={onr} alt="" />
          </h2>
          <h4>
            Hot Africa, we offer original, exclusive <br />
            and premium stories. Everything you <br /> want to watch, anytime,
            anywhere and <br /> as much.
          </h4>
          <div className={style.stb}>
            <button className={style.storebtn}>
              <img src={aple} alt="" />
              <div className={style.apletext}>
                <h4>Download on the</h4>
                <h1>App Store</h1>
              </div>
            </button>
            <button className={style.storebtn}>
              <img src={plm} alt="" />
              <div className={style.plmtext}>
                <h4>Get it on</h4>
                <h1>Google Play</h1>
              </div>
            </button>
          </div>
          <div className={style.socialset}>
            <button>
              <img src={img} alt="" />
            </button>
            <button>
              <img src={inst} alt="" />
            </button>
            <button>
              <img src={twt} alt="" />
            </button>
            <button>
              <img src={ytb} alt="" />
            </button>
          </div>
          <h5>
            <span>Terms of use</span> <span>Privacy Policy</span>{" "}
            <span>SiteMap</span>
          </h5>
          <h6>Copyright © 2022 Hot Africa. All rights reserved.</h6>
        </div>
        <div className={style.f1}>
          <h2>
            <i className="bi bi-person-circle"></i> Sign in
          </h2>
          <h4>Personal data</h4>
          <h4>Choosing a Plan</h4>
          <h4>Payment</h4>
        </div>
        <div className={style.f2}>
          <h2>Movies</h2>
          <h4>Lock Upp</h4>
          <h4>Pavitra Rishta</h4>
          <h4>Girgit</h4>
          <h4>Hai Taubba Season 3</h4>
          <h4>Cartel</h4>
          <h4>Crimes And Confessions</h4>
          <h4>Puncch Beat Season 2</h4>
          <h4>Broken But Beautiful Season 3</h4>
        </div>
        <div className={style.f3}>
          <h2>Series</h2>
          <h4>X.X.X. Season 2 </h4>
          <h4>Gandii Baat Season 5</h4>
          <h4>Gandii Baat Season 6</h4>
          <h4>Broken But Beautiful Season 1</h4>
          <h4>Broken But Beautiful Season 2</h4>
          <h4>Class Of 2020</h4>
          <h4>Bekaaboo Season 1</h4>
          <h4>Ragini MMS Returns Season 2</h4>
        </div>
        <div className={style.legalLinks}>
          <h5>Terms of use</h5>
          <h5>Privacy Policy</h5>
          <h5>SiteMap</h5>
        </div>
        <h6>Copyright © 2022 Hot Africa. All rights reserved.</h6>
       </div>
       <div className={style.f1}>
        <h2><i className="bi bi-person-circle"></i> Sign in</h2>
        <h4>Personal data</h4>
        <h4>Choosing a Plan</h4>
        <h4>Payment</h4>
       </div>
       <div className={style.f2}>
        <h2>Movies</h2>
        <h4>Lock Upp</h4>
        <h4>Pavitra Rishta</h4>
        <h4>
          Girgit
        </h4>
        <h4>
          Hai Taubba Season 3
        </h4>
        <h4>
          Cartel
        </h4>
        <h4>
          Crimes And Confessions
        </h4>
        <h4>
          Puncch Beat Season 2
        </h4>
        <h4>
          Broken But Beautiful Season 3
        </h4>
       </div>
       <div className={style.f3}>
        <h2>Series</h2>
        {SERIES.map((series) => (
          <h4 key={series.id}>{series.title}</h4>
        ))}
       </div>
      </div>
    </div>
  );
}

export default Footer;
