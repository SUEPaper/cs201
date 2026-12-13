import React, {type ReactNode} from 'react';

import CourseInfos from '../CourseInfos';
import Teachers from '../Teachers';
import TAs from '../TAs';
import Maintainers from '../Maintainers';

import styles from './index.module.css';

export default function HomepageFeatures(): ReactNode {
  return (
    <div className={styles.pageContainer}>
      <CourseInfos />
      <Teachers />
      <TAs />
      <Maintainers />
    </div>
  );
}
