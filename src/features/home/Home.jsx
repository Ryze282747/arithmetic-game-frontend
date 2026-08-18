import Hero from '../../shared/components/Hero.jsx';
import Cards from './components/Cards.jsx';
import campus from '../../shared/assets/campus.svg';

import styles from './Home.module.css';

function Home() {
  
  const hero = {
    title: "Sharpen Your",
    highlighted: "Math Skills.",
    subtitle: "Solve exciting arithmetic challenges, improve your speed and accuracy, and climb the leaderboard one problem at a time.",
    img: campus
  };
  
  return(
    <main className={styles.mainContainer}>
      <Hero hero={hero}/>
      <Cards/>
    </main>
  );
}

export default Home;