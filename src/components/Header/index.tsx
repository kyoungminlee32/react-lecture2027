import { NavLink } from "react-router-dom";
import styles from "./Header.module.scss";

// 보여지는 링크 경로
const NAV_ITEMS = [
  { to: "/", label: "홈", end: true },
  { to: "/alert-guide", label: "팝업가이드" },
  { to: "/prototype/sample/use-hook-Id", label: "useId" },
  { to: "/prototype/sample/use-hook-Effect", label: "useEffect" },
  { to: "/prototype/sample/use-hook-Memo", label: "useMemo" },
  { to: "/prototype/sample/use-hook-Context", label: "useContext" },
  { to: "/prototype/sample/use-hook-Ref", label: "useRef" },
  { to: "/prototype/sample/use-hook-Callback", label: "useCallback" },
  { to: "/prototype/sample/use-hook-Reducer", label: "useReducer" },
];

export const Header = () => {
  return (
    <header className={styles.header}>
      <nav aria-label="메인 내비게이션">
        <ul className={styles.nav}>
          {NAV_ITEMS.map(({ to, label, end }) => (
            <li key={to} className={styles.menuItem}>
              <NavLink
                to={to}
                end={end}
                className={({ isActive }) =>
                  isActive ? `${styles.menuLink} active` : styles.menuLink
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};
