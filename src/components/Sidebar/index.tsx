import { NavLink } from "react-router-dom";
import styles from "./Sidebar.module.scss";

export const Sidebar = () => {
  return (
    <aside className={styles.sidebarWrap}>
      <nav aria-label="사이드 내비게이션">
        <ul className={styles.sidebarNav}>
          <li className={styles.sidebarItem}>
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                isActive ? `${styles.sidebarLink} active` : styles.sidebarLink
              }
            >
              대시보드
            </NavLink>
          </li>
        </ul>
      </nav>
    </aside>
  );
};
