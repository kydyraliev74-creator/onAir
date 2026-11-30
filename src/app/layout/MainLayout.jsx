import { Outlet } from "react-router-dom";

import Header from "../../widgets/Header/Header";
import Footer from "../../widgets/Footer/Footer";

import styles from "./MainLayout.module.scss";

function MainLayout() {
  return (
    <div className={styles.layout}>
      <Header />

      <main className={styles.main}>
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

export default MainLayout;
