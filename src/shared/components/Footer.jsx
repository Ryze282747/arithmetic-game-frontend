import { Link } from "react-router-dom";
import useAuth from '../../features/auth/hooks/useAuth.js';
import styles from "./Footer.module.css";

function Footer() {
  
  const links = {
    facebook: "https://www.facebook.com/zylle.mojica.2024",
    github: "https://github.com/ryze282747",
  };
  
  const { loading, user } = useAuth();
  
  if (loading) {
    return null;
  }
  
  if (user) {
    return null;
  }
  
  return (
    <footer className={styles.footer}>

      <div className={styles.links}>
        <Link to="/">| Home |</Link>
        <a href={links.facebook}>| Contact Us |</a>
        <a href={links.github}>| Github |</a>
      </div>

      <p className={styles.copyright}>
        © 2026 MathBlitz. All rights reserved.
      </p>

    </footer>
  );
}

export default Footer;