import React from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './HomepageFeatures.module.css';

const FeatureList = [
  {
    title: 'Comprehensive Modules',
    description: (
      <>
        Four in-depth modules covering everything from ROS 2 middleware to Vision-Language-Action systems.
      </>
    ),
  },
  {
    title: 'Hands-on Learning',
    description: (
      <>
        Practical exercises and code examples designed for advanced AI and robotics students.
      </>
    ),
  },
  {
    title: 'Industry Standards',
    description: (
      <>
        Learn with tools and frameworks used in real-world humanoid robotics development.
      </>
    ),
  },
];

function Feature({Svg, title, description}) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        {/* You can add an icon or image here if desired */}
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}