import React from 'react'
import React, { useEffect, useRef, useState } from "react";
import { CgProfile } from "react-icons/cg";
import { MdOutlineSearch } from "react-icons/md";

import Logo from "../../shared/assets/white-onair-logo.svg";
import style from "../Header/Header.module.scss";

const MOVIE_GENRES = [
  "Action",
  "Adventure",
  "Animation",
  "Comedy",
  "Crime",
  "Documentary",
  "Drama",
  "Family",
  "Fantasy",
  "Horror",
  "Romance",
  "Sci-Fi",
  "Thriller",
];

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

const MENU = [
  { label: "Movies", href: "#movies", sub: MOVIE_GENRES },
  { label: "Series", href: "#series", sub: SERIES_GENRES },
  { label: "Channels", href: "#channels", sub: CHANNEL_CATEGORIES },
  { label: "Music", href: "#music", sub: MUSIC_GENRES },
];

const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

function Header() {
  const [openMenu, setOpenMenu] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const navRef = useRef(null);
  const inputRef = useRef(null);

  // меню сыртын басканда же Esc басканда жабылат
  useEffect(() => {
    const onClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    };
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setSearchOpen(false);
      }
    };

    document.addEventListener("click", onClickOutside);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClickOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  // search ачылганда input'ка фокус
  useEffect(() => {
    if (searchOpen) inputRef.current?.focus();
  }, [searchOpen]);

  // тачскринде биринчи басуу dropdown ачат
  const handleTopClick = (e, item) => {
    const noHover = window.matchMedia("(hover: none)").matches;
    if (noHover && item.sub && openMenu !== item.label) {
      e.preventDefault();
      setOpenMenu(item.label);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    // бул жерге издөө логикасын жазыңыз: query
  };

  return (
    <div>
      
    </div>
  )
    <header className={style.header}>
      <div className={style.headerBlock}>
        <a href="/" className={style.logo}>
          <img src={Logo} alt="Logo" />
        </a>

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
                } ${openMenu === item.label ? style.open : ""}`}
              >
                <a
                  href={item.href}
                  aria-haspopup={item.sub ? "true" : undefined}
                  aria-expanded={openMenu === item.label}
                  onClick={(e) => handleTopClick(e, item)}
                >
                  {item.label}
                </a>

                {item.sub && (
                  <div className={style.dropdownWrap}>
                    <ul className={style.dropdown}>
                      {item.sub.map((sub) => (
                        <li key={sub}>
                          <a
                            href={`${item.href}-${slugify(sub)}`}
                            onClick={() => setOpenMenu(null)}
                          >
                            {sub}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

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
                onBlur={() => !query && setSearchOpen(false)}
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

          {/* SIGN IN */}
          <button
            type="button"
            className={`${style.actionBtn} ${style.signIn}`}
          >
            <CgProfile className={style.actionIcon} />
            <span>Sign in</span>
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header