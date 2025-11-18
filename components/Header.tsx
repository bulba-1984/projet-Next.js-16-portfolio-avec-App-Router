import Link from 'next/link';
import styles from '../styles/Header.module.css';

const Header = () => (
  <header className={styles.header}>
    <nav>
      <Link href='/' className={styles.navLink}>Accueil</Link> | 
      <Link href='/about' className={styles.navLink}>À propos</Link> | 
      <Link href='/projects' className={styles.navLink}>Projets</Link> | 
      <Link href='/contact' className={styles.navLink}>Contact</Link>
    </nav>
  </header>
);

export default Header;
