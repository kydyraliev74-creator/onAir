import { Outlet, useLocation } from "react-router-dom";

import Header from "../../widgets/Header/Header";
import Footer from "../../widgets/Footer/Footer";

import styles from "./MainLayout.module.scss";

function MainLayout() {
  const { pathname } = useLocation();
  const showSiteChrome = pathname !== "/";

  return (
    <div className={styles.layout}>
      {showSiteChrome && <Header />}

      <main className={styles.main}>
        <Outlet />
      </main>

      {showSiteChrome && <Footer />}
    </div>
  );
}

export default MainLayout;
