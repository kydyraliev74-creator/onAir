import styles from "./GamesAll.module.scss";

const GAMES = [
  { title: "Super Mario", image: "/images/mario.png" },
  { title: "Fortnite", image: "/images/fortnite.png" },
  { title: "Battlefield", image: "/images/Battlefield_2042_Cover_Art.png" },
  { title: "Batman", image: "/images/games-Standard-Block-batman3.png" },
  { title: "Sony", image: "/images/sonyfirstparty.png" },
  { title: "Warrior", image: "/images/Mask group.png" },
  { title: "Sonic", image: "/images/Sonic_DashPlus.png" },
];

function AllGames() {
  return (
    <main className={styles.page}>
      <div className={styles.heading}>
        <h1>All Games</h1>
      </div>

      <div className={styles.grid}>
        {GAMES.map((game) => (
          <article className={styles.card} key={game.title}>
            <img src={game.image} alt={game.title} />
            <div className={styles.cardInfo}>
              <h3>{game.title}</h3>
              <span>Explore</span>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}

export default AllGames;
