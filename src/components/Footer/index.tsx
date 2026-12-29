import styles from "./Footer.module.scss";

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <p className={styles.footerText}>© 2026 All rights reserved.</p>
      <nav aria-label="소셜 링크" className={styles.socialMediaGroup}>
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.socialMediaLink}
        >
          GitHub
        </a>
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.socialMediaLink}
        >
          Instagram
        </a>
      </nav>
    </footer>
  );
};
