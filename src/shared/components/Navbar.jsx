import { NavLink } from 'react-router-dom';
import useAuth from '../../features/auth/hooks/useAuth.js';
import { NavbarLinks } from '../../constants/navbarConfig.js';
import styles from './Navbar.module.css';

function Navbar() {
  
  const { user, loading } = useAuth();
  
  const links = user ? NavbarLinks.studentNavbar : NavbarLinks.homeNavbar;
  
  if (loading) {
    return null;
  }
  
  return(
    
    <nav className={styles.navbar}>
      
      <div className={styles.logo}>
        <i className="ri-graduation-cap-line"></i>
        <h4>MathBlitz</h4>
      </div>
      
      <div className={styles.navLinks}>
        
        {links.map((link) => <NavLink key={link.path} to={link.path} className={({isActive}) => `${styles.link} ${isActive ? styles.active: ""}`}>{link.name}</NavLink>)}
        
      </div>
      
    </nav>
    
  );
  
}

export default Navbar;