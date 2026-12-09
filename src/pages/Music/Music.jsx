import { useState } from "react";
import { useSearchMusicQuery } from "../../shared/redux/music/MusicApi";
import styles from "./Music.module.scss";

function Music() {
  const [search, setSearch] = useState("popular music");
  const [playing, setPlaying] = useState(null);

  const { data = [], isLoading, isError } = useSearchMusicQuery(search);

  const handlePlay = (song) => {
    if (playing?.trackId === song.trackId) {
      setPlaying(null);
    } else {
      setPlaying(song);
    }
  };

  return (
    <main className={styles.music}>
      <div className="container">
        <h1>Music</h1>

        <input
          className={styles.search}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search music..."
        />

        {isLoading && <p>Loading music...</p>}
        {isError && <p>Music жүктөлгөн жок.</p>}

        <div className={styles.grid}>
          {data.map((song) => (
            <article className={styles.card} key={song.trackId}>
              <img
                src={song.artworkUrl100?.replace("100x100", "400x400")}
                alt={song.trackName}
              />

              <h3>{song.trackName}</h3>
              <p>{song.artistName}</p>
              <span>{song.collectionName}</span>

              <button
                onClick={() => handlePlay(song)}
                disabled={!song.previewUrl}
              >
                {playing?.trackId === song.trackId ? "Pause" : "Play"}
              </button>
            </article>
          ))}
        </div>

        {playing && (
          <div className={styles.player}>
            <div>
              <strong>{playing.trackName}</strong>
              <p>{playing.artistName}</p>
            </div>

            <audio
              key={playing.trackId}
              src={playing.previewUrl}
              controls
              autoPlay
            />
          </div>
        )}
      </div>
    </main>
  );
}

export default Music;
