import styles from './Hero.module.css';

function Hero({hero}) {
  
  const {title, highlighted, subtitle, img} = hero;
  return(
    <section className={styles.hero}>
      <h1>{title} <span>{highlighted}</span></h1>
      <img src={img}></img>
      <p>{subtitle}</p>
    </section>
  );
  
}

export default Hero;