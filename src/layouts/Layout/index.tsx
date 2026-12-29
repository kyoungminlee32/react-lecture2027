// import { useLocation } from "react-router-dom";
import { Header } from "../../components/Header";
import { Sidebar } from "../../components/Sidebar";
import { Footer } from "../../components/Footer";
import styles from "./Layout.module.scss";

interface Props {
  children: React.ReactNode;
}

export const Layout = ({ children }: Props) => {
  // const location = useLocation();

  return (
    <div className={styles.container}>
      <Header />
      <div className={styles.content}>
        <Sidebar />
        <main className={styles.main}>{children}</main>
      </div>
      <Footer />
    </div>
  );
};
