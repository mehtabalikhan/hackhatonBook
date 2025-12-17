import React from 'react';
import clsx from 'clsx';
import styles from './EducationalLayout.module.css';

/**
 * Component for educational content layout
 */
export default function EducationalLayout({children, title, description}) {
  return (
    <div className={styles.educationalLayout}>
      <header className={clsx('hero hero--primary', styles.heroBanner)}>
        <div className="container">
          {title && <h1 className="hero__title">{title}</h1>}
          {description && <p className="hero__subtitle">{description}</p>}
        </div>
      </header>
      <main>
        {children}
      </main>
    </div>
  );
}