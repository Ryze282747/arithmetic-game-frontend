import { Link } from 'react-router-dom';
import styles from './Card.module.css';

function Card({ card, type, role }) {
  
  const {logo, subtitle, title, FormComponent} = card;
  
  return(
    <section className={styles.cardContainer}>
      
      <div className={styles.card}>
        
        <div className={styles.cardHeader}>
          
          <div className={styles.logo}>
            <i className={logo}></i>
          </div>
          
          <h2>{title}</h2>
          <p>{subtitle}</p>
          
        </div>
        <FormComponent />
        
        {type === "signup" && <p>Already have an account? <Link to="/login/student">Login</Link></p>}
        
        {role === "student" && <p>Don't have an account? <Link to="/signup">Signup</Link></p>}
      </div>
      
    </section>
  );
  
}

export default Card;