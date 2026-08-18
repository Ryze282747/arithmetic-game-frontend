import campus from '../../shared/assets/campus.svg';
import styles from './Signup.module.css';
import Card from './components/Card.jsx';
import Hero from './components/Hero.jsx';
import { SIGNUP_CARD } from './constants/cardConfig.js';
import { SIGNUP_HERO } from './constants/heroConfig.js';

function Signup() {
  
  return(
    <main className={styles.mainContainer}>
      <Hero hero={SIGNUP_HERO}/>
      <Card card={SIGNUP_CARD} type="signup"/>
    </main>
  );
}

export default Signup;