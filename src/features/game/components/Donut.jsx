import { useEffect, useState } from "react";
import styles from "./Donut.module.css";

function Donut({ percentage }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let current = 0;

    const timer = setInterval(() => {
      current += 1;

      if (current >= percentage) {
        current = percentage;
        clearInterval(timer);
      }

      setProgress(current);
    }, 10);

    return () => clearInterval(timer);
  }, [percentage]);

  return (
    <div
      className={styles.donut}
      style={{
        "--percentage": `${progress}%`,
      }}
    >
      <span>{progress}%</span>
    </div>
  );
}

export default Donut;