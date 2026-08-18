import styles from './Loading.module.css';

function Loading({ msg }) {
  return (
    <div className={styles.loading}>

      <h2>{ msg }</h2>

      <div className={styles.dots}>
        <span></span>
        <span></span>
        <span></span>
      </div>

      <p>Please wait a moment...</p>
    </div>
  );
}

export default Loading;