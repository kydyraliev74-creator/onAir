import { useState, useEffect, useRef } from "react";
import style from "./ChannelsCard.module.scss";

const CHANNELS = [
  {
    id: 1,
    logo: "fox",
    number: 212,
    image: "/images/Rectangle 158.png",
    now: "Monster Trucks",
    next: "Emilly Watson",
  },
  {
    id: 2,
    logo: "abc",
    number: 122,
    image: "/images/Rectangle 159.png",
    now: "Monster Trucks",
    next: "Emilly Watson",
  },
  {
    id: 3,
    logo: "nbc",
    number: 123,
    image: "/images/Rectangle 160.png",
    now: "Monster Trucks",
    next: "Emilly Watson",
  },
  {
    id: 4,
    logo: "espn",
    number: 35,
    image: "/images/Rectangle 161.png",
    now: "Monster Trucks",
    next: "Emilly Watson",
  },
  {
    id: 5,
    logo: "usa",
    number: 87,
    image: "/images/Rectangle 162.png",
    now: "Monster Trucks",
    next: "Emilly Watson",
  },
  {
    id: 6,
    logo: "tru",
    number: 212,
    image: "/images/Rectangle 163.png",
    now: "Monster Trucks",
    next: "Emilly Watson",
  },
];

/* CHANNEL LOGOS */

const Logo = ({ type }) => {
  switch (type) {
    case "fox":
      return (
        <span className={`${style.logoBox} ${style.fox}`}>
          <b>FOX</b>
          <small>CHANNEL</small>
        </span>
      );

    case "abc":
      return (
        <span className={`${style.logoBox} ${style.abc}`}>
          <i>abc</i>
        </span>
      );

    case "nbc":
      return (
        <span className={`${style.logoBox} ${style.nbc}`}>
          <em className={style.peacock} />
          <b>NBC</b>
        </span>
      );

    case "espn":
      return (
        <span className={`${style.logoBox} ${style.espn}`}>
          <b>ESPN</b>
        </span>
      );

    case "usa":
      return (
        <span className={`${style.logoBox} ${style.usa}`}>
          <b>USA</b>
        </span>
      );

    default:
      return (
        <span className={`${style.logoBox} ${style.tru}`}>
          <b>
            tru<u>TV</u>
          </b>
        </span>
      );
  }
};

/* SINGLE CARD */

const Card = ({ channel, open, onToggle }) => {
  const handleClick = () => {
    const isTouch = window.matchMedia(
      "(hover: none), (pointer: coarse)",
    ).matches;

    if (isTouch) {
      onToggle();
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onToggle();
    }
  };

  return (
    <div className={`${style.slot} ${open ? style.active : ""}`}>
      <article
        className={`${style.card} ${open ? style.open : ""}`}
        tabIndex={0}
        aria-expanded={open}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
      >
        {/* POSTER */}

        <img
          className={style.poster}
          src={channel.image}
          alt=""
          loading="lazy"
          draggable="false"
        />

        <div className={style.shade} />

        {/* DETAILS */}

        <div className={style.details}>
          <div className={style.pills}>
            <span className={style.label}>Showing Now</span>
            <span className={style.pill}>{channel.now}</span>

            <span className={`${style.label} ${style.labelNext}`}>Up Next</span>
            <span className={style.pill}>{channel.next}</span>
          </div>

          {/* WATCH BUTTON */}

          <div className={style.bottom}>
            <button
              type="button"
              className={style.watch}
              onClick={(event) => event.stopPropagation()}
            >
              Watch Now
            </button>
          </div>
        </div>

        {/* LOGO + NUMBER */}

        <div className={style.badge}>
          <div className={style.logoArea}>
            <Logo type={channel.logo} />
          </div>

          <div className={style.number}>{channel.number}</div>
        </div>
      </article>
    </div>
  );
};

/* MAIN COMPONENT */

const ChannelsCard = ({ variant = "preview" }) => {
  const [openId, setOpenId] = useState(null);
  const containerRef = useRef(null);

  const isAll = variant === "all";

  const handleToggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setOpenId(null);
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
    };
  }, []);

  return (
    <section className={style.ChannelsBlock}>
      {isAll && <h1 className={style.title}>New Channels</h1>}

      <div
        className={`${style.Cardbox} ${isAll ? style.allGrid : ""}`}
        ref={containerRef}
      >
        {CHANNELS.map((channel) => (
          <Card
            key={channel.id}
            channel={channel}
            open={openId === channel.id}
            onToggle={() => handleToggle(channel.id)}
          />
        ))}
      </div>
    </section>
  );
};

export default ChannelsCard;
