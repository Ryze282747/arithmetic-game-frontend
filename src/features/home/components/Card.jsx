import { useNavigate } from 'react-router-dom';
import styles from './Card.module.css';

function Card(props) {
  
  const navigate = useNavigate();
  
  const handleButton = () => {
    navigate(props.path, {replace: true});
  }
  
  return(
    <div className={styles.card}>
      
      <div className={styles.logo}>
        <i className={props.icon}></i>
      </div>
      
      <h2>{props.role}</h2>
      
      <p>{props.description}</p>
      
      <button onClick={handleButton}>{`${props.role} Login`}</button>
      
    </div>
  );
}

export default Card;