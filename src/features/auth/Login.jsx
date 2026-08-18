import { Navigate } from 'react-router-dom';
import styles from './Login.module.css';
import Card from './components/Card.jsx';
import Hero from './components/Hero.jsx';
import { LOGIN_CARDS } from './constants/cardConfig.js';
import { LOGIN_HERO } from './constants/heroConfig.js';
import useRoleFromParams from './hooks/useRoleFromParams.js';

function Login() {
  
  const { role, isValid, redirect } = useRoleFromParams();
  
  if (!isValid) {
    return (
      <Navigate to={redirect} replace/>
    );
  }
  
  return(
    <main className={styles.mainContainer}>
      <Hero hero={LOGIN_HERO}/>
      <Card card={LOGIN_CARDS[role]} type="login" role={role}/>
    </main>
  );
  
}

export default Login;