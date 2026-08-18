import { useNavigate } from 'react-router-dom';
import styles from './Option.module.css';

function Option({icon, name, description, path}) {
  
  const navigate = useNavigate()
  
  const handleClick = () => {
    navigate(path, {replace: true});
  }
  
  return(
    <div className={styles.option} onClick={handleClick}>
      
      <div className={styles.icon}>
        <i className={icon}></i>
      </div>
      
      <div className={styles.text}>
        <h4>{name}</h4>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default Option;