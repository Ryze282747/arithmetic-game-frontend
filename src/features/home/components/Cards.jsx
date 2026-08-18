import styles from './Cards.module.css';
import Card from './Card.jsx';


function Cards() {
  
  const cards = [
    {
      role: "Student",
      icon: "ri-graduation-cap-line",
      description: "Solve math challenges, improve your skills, and track your progress.",
      path: "/login/student"
    },
    { 
      role: "Admin",
      icon: "ri-briefcase-line",
      description: "Manage questions, users, and game data with ease.",
      path: "/login/admin"
    },
  ];
  
  return(
    
    <section className={styles.cardsSection}>
      
      <div className={styles.cardsHeading}>
        <h2>Login as</h2>
        <p>Select role to continue.</p>
      </div>
      
      <div className={styles.cardsContainer}>
        
        {cards.map(card => (<Card key={card.role} role={card.role} icon={card.icon} description={card.description} path={card.path}/>))}
        
      </div>
      
    </section>
    
  );
}

export default Cards;