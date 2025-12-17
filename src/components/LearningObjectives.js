import React from 'react';
import clsx from 'clsx';
import styles from './LearningObjectives.module.css';

/**
 * Component to display learning objectives in a standardized format
 */
export default function LearningObjectives({objectives}) {
  return (
    <div className={clsx('margin--lg', styles.learningObjectives)}>
      <h3 className={styles.title}>Learning Objectives</h3>
      <ul className={styles.objectivesList}>
        {objectives.map((objective, index) => (
          <li key={index} className={styles.objectiveItem}>
            {objective}
          </li>
        ))}
      </ul>
    </div>
  );
}