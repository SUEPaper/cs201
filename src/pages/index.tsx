import React, {type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';

import styles from './index.module.css';

function HomepageHeader(): ReactNode {
  const logoUrl = useBaseUrl('/img/logo.png');

  return (
    <header className={styles.heroBanner}>
      <div className={styles.heroInner}>
        <div className={styles.heroTitleRow}>
          <img
            src={logoUrl}
            alt="CS 201 课程徽标"
            className={styles.heroSeal}
            width={64}
            height={64}
          />
          <h1 className={styles.heroTitle}>CS 201: Python 程序设计</h1>
        </div>
        <p className={styles.heroSubtitle}>
          上海电力大学数理学院课程，系统训练计算思维、Python 核心语法与工程实践。
        </p>
        <div className={styles.heroActions}>
          <Link to="/basic/" className={styles.heroPrimaryBtn}>
            <span>开始预学习</span>
            <svg
              className={styles.heroPrimaryBtnIcon}
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4.5 10h11" />
              <path d="m11 5.5 4.5 4.5-4.5 4.5" />
            </svg>
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title="CS201"
      description="CS 201: Python 程序设计课程主页，包含课程简介、授课时间地点、授课老师与助教信息。"
    >
      <HomepageHeader />
      <main className={styles.mainContent}>
        <HomepageFeatures />
      </main>
    </Layout>
  );
}
