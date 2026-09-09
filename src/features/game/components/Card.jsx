import styles from './Card.module.css';

function Card({icon, value, name}) {
  
  return(
    
    <div className={styles.card}>
      
      <div className={styles.icon}>
        <i className={icon}></i>
      </div>
      
      <div className={styles.text}>
        <h2>{value}</h2>
        <p>{name}</p>
      </div>
      
    </div>
    
  );
  
}

export default Card;