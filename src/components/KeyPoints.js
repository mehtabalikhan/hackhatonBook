import React from 'react';
import clsx from 'clsx';
import styles from './KeyPoints.module.css';

/**
 * Component to highlight key points in educational content
 */
export default function KeyPoints({points}) {
  return (
    <div className={clsx('margin--lg', styles.keyPoints)}>
      <h3 className={styles.title}>Key Points</h3>
      <ul className={styles.pointsList}>
        {points.map((point, index) => (
          <li key={index} className={styles.pointItem}>
            {point}
          </li>
        ))}
      </ul>
    </div>
  );
}