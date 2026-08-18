import styles from './Hero.module.css';

function Hero({hero}) {
  
  const {title, highlighted, subtitle, img} = hero;
  
  return(
    
    <section className={styles.hero}>
      
      <div className={styles.header}>
        
        <h1>{title} <span>{highlighted}</span></h1>
        
        <p>{subtitle}</p>
      </div>
      
      <div className={styles.heroImg}>
        <img src={img}></img>
      </div>
      
    </section>
    
  );
}

export default Hero;