import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { CgProfile } from "react-icons/cg";
import { MdOutlineSearch, MdClose } from "react-icons/md";

import Logo from "../../shared/assets/white-onair-logo.svg";
import style from "../Header/Header.module.scss";
import { useGetGenresQuery } from "../../shared/redux/movie/MovieApi";

/* SERIES GENRES */

const SERIES_GENRES = [
  "Action",
  "Comedy",
  "Crime",
  "Drama",
  "Fantasy",
  "Kids",
  "Mystery",
  "Reality",
  "Sci-Fi",
  "Thriller",
];

/* CHANNEL CATEGORIES */

const CHANNEL_CATEGORIES = [
  "Classical",
  "Education",
  "Entertainment",
  "Free-to-Air (Trial)",
  "Fun",
  "Gospel",
  "Indian",
  "Jazz",
  "Kids",
  "Live cams",
  "Movies",
  "Music",
  "News",
  "R&B",
  "Religion",
  "Rock",
  "Science",
];

/* MUSIC GENRES */

const MUSIC_GENRES = [
  "Classical",
  "Jazz",
  "Pop",
  "Rock",
  "R&B",
  "Hip-Hop",
  "Electronic",
  "Gospel",
  "Indian",
];

/* MOBILE MENU */

const MOBILE_MENU = [
  { label: "Movies", href: "/movies" },
  { label: "Channels", href: "/channels" },
  { label: "Series", href: "/series" },
  { label: "Music", href: "/music" },
  { label: "Games", href: "/games" },
];

/* SLUG */

const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

function Header() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);

  const navRef = useRef(null);
  const profileRef = useRef(null);
  const inputRef = useRef(null);

  /* GET MOVIE GENRES FROM API */

  const {
    data: genresData = [],
    isLoading: genresLoading,
    isError: genresError,
  } = useGetGenresQuery();

  const movieGenres = Array.isArray(genresData) ? genresData : [];

  /* DESKTOP MENU */

  const MENU = [
    {
      label: "Movies",
      href: "/movies",
      sub: movieGenres,
    },
    {
      label: "Series",
      href: "/series",
      sub: SERIES_GENRES,
    },
    {
      label: "Channels",
      href: "/channels",
      sub: CHANNEL_CATEGORIES,
    },
    {
      label: "Music",
      href: "/music",
      sub: MUSIC_GENRES,
    },
  ];

  /* CLICK OUTSIDE + ESC */

  useEffect(() => {
    const onClickOutside = (e) => {
      const clickedNav = navRef.current?.contains(e.target);
      const clickedProfile = profileRef.current?.contains(e.target);

      if (!clickedNav && !clickedProfile) {
        setOpenMenu(null);
      }
    };

    const onKey = (e) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setMobileOpen(false);
        setOpenMenu(null);
      }
    };

    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  /* SEARCH FOCUS */

  useEffect(() => {
    if (searchOpen) {
      inputRef.current?.focus();
    }
  }, [searchOpen]);

  /* MOBILE SCROLL LOCK */

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  /* CLOSE MOBILE ON DESKTOP */

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 769px)");

    const onChange = (e) => {
      if (e.matches) {
        setMobileOpen(false);
      }
    };

    mq.addEventListener("change", onChange);

    return () => {
      mq.removeEventListener("change", onChange);
    };
  }, []);

  /* SEARCH */

  const handleSearchSubmit = (e) => {
    e.preventDefault();

    const searchValue = query.trim();

    if (!searchValue) return;

    navigate(`/search?q=${encodeURIComponent(searchValue)}`);

    setSearchOpen(false);
    setQuery("");
    setMobileOpen(false);
  };

  /* MOBILE */

  const closeMobile = () => {
    setMobileOpen(false);
  };

  /* PROFILE */

  const toggleProfile = () => {
    setOpenMenu((prev) => (prev === "profile" ? null : "profile"));
  };

  const closeProfile = () => {
    setOpenMenu(null);
  };

  /* MENU LINK */

  const getSubLink = (item, sub) => {
    if (item.label === "Movies") {
      return `/movies/${sub.slug}`;
    }

    const subName = typeof sub === "string" ? sub : sub.name;

    return `${item.href}/${slugify(subName)}`;
  };

  const getSubName = (sub) => (typeof sub === "string" ? sub : sub.name);

  return (
    <header className={style.header}>
      <div className={style.headerBlock}>
        {/* LOGO */}

        <Link to="/" className={style.logo}>
          <img src={Logo} alt="Logo" />
        </Link>

        {/* DESKTOP NAV */}

        <nav
          ref={navRef}
          className={style.headerNav}
          aria-label="Main navigation"
        >
          <ul className={style.headerMenu}>
            {MENU.map((item) => (
              <li
                key={item.label}
                className={`${style.menuItem} ${
                  item.sub ? style.hasDropdown : ""
                } ${
                  item.href.startsWith("/") &&
                  (pathname === item.href ||
                    pathname.startsWith(`${item.href}/`))
                    ? style.currentRoute
                    : ""
                }`}
              >
                <Link
                  to={item.href}
                  aria-haspopup={item.sub ? "true" : undefined}
                >
                  {item.label}
                </Link>

                {item.sub && (
                  <div className={style.dropdownWrap}>
                    <ul className={style.dropdown}>
                      {item.label === "Movies" && genresLoading && (
                        <li>
                          <span>Loading genres...</span>
                        </li>
                      )}

                      {item.label === "Movies" && genresError && (
                        <li>
                          <span>Genres unavailable</span>
                        </li>
                      )}

                      {item.sub.map((sub) => (
                        <li key={typeof sub === "string" ? sub : sub.id}>
                          <Link
                            to={getSubLink(item, sub)}
                            onClick={() => setOpenMenu(null)}
                          >
                            {getSubName(sub)}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* RIGHT ACTIONS */}

        <div className={style.actions}>
          {/* SEARCH */}

          {searchOpen ? (
            <form
              className={style.searchForm}
              role="search"
              onSubmit={handleSearchSubmit}
            >
              <MdOutlineSearch className={style.searchIcon} />

              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onBlur={() => {
                  if (!query) {
                    setSearchOpen(false);
                  }
                }}
                placeholder="Search movie"
                aria-label="Search movie"
              />
            </form>
          ) : (
            <button
              type="button"
              className={style.actionBtn}
              onClick={() => setSearchOpen(true)}
            >
              <MdOutlineSearch className={style.actionIcon} />
              <span>Search</span>
            </button>
          )}

          {/* PROFILE */}

          <div ref={profileRef} className={style.profileWrap}>
            <button
              type="button"
              className={`${style.actionBtn} ${style.profileBtn}`}
              onClick={toggleProfile}
              aria-haspopup="true"
              aria-expanded={openMenu === "profile"}
            >
              <CgProfile className={style.actionIcon} />
              <span>Profile</span>
            </button>

            {openMenu === "profile" && (
              <div className={style.profileDropdown}>
                <Link to="/profile" onClick={closeProfile}>
                  Profile
                </Link>

                <Link to="/plans" onClick={closeProfile}>
                  Plans
                </Link>

                <Link to="/payment-history" onClick={closeProfile}>
                  Payment History
                </Link>

                <button type="button" onClick={closeProfile}>
                  Log out
                </button>
              </div>
            )}
          </div>
        </div>

        {/* MOBILE BURGER */}

        <button
          type="button"
          className={style.burger}
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
          aria-expanded={mobileOpen}
        >
          <span className={style.burgerLines}>
            <i />
            <i />
            <i />
          </span>

          <span className={style.burgerText}>Menu</span>
        </button>
      </div>

      {/* MOBILE MENU */}

      {mobileOpen && (
        <div
          className={style.mobileMenu}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile menu"
        >
          {/* MOBILE TOP */}

          <div className={style.mobileTop}>
            <Link to="/" className={style.logo} onClick={closeMobile}>
              <img src={Logo} alt="Logo" />
            </Link>

            <button
              type="button"
              className={style.closeBtn}
              onClick={closeMobile}
              aria-label="Close menu"
            >
              <MdClose />
            </button>
          </div>

          {/* MOBILE SEARCH */}

          <form
            className={style.mobileSearch}
            role="search"
            onSubmit={handleSearchSubmit}
          >
            <MdOutlineSearch className={style.mobileSearchIcon} />

            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search"
              aria-label="Search"
            />
          </form>

          {/* MOBILE NAV */}

          <ul className={style.mobileList}>
            {MOBILE_MENU.map((item) => (
              <li key={item.label}>
                <Link to={item.href} onClick={closeMobile}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* MOBILE PROFILE */}

          <button
            type="button"
            className={style.mobileSignIn}
            onClick={() => {
              closeMobile();
              navigate("/profile");
            }}
          >
            <CgProfile />
            <span>Profile</span>
          </button>
        </div>
      )}
    </header>
  );
}

export default Header;
