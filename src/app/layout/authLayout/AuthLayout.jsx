import { Outlet } from "react-router-dom";
import styles from "./AuthLayout.module.scss";

function AuthLayout() {
  return (
    <div className={styles.authLayout}>
      <main className={styles.content}>
        <Outlet />
      </main>
    </div>
  );
}

export default AuthLayout;
