import React, {type ReactNode} from 'react';
import Link from '@docusaurus/Link';

import styles from '../HomepageFeatures/index.module.css';

function CourseInfos(): ReactNode {
  return (
    <section className={styles.section} aria-labelledby="course-info-heading">
      <div className={styles.sectionHeader}>
        <h2 id="course-info-heading" className={styles.sectionTitle}>
          课程信息
        </h2>
      </div>

      <div className={styles.courseGrid}>
        <div className={styles.courseOverview}>
          <p className={styles.courseParagraph}>
            Python语言是一种解释型的、面向对象的计算机程序设计语言，广泛用于数据分析、机器学习、科学计算、软件开发等领域，特别适用于快速的应用程序开发。本课程要求学生掌握程序设计的理论与方法，具备计算思维，熟悉Python语言的基本语法和常用函数库，能够分析和解决常见计算问题，并使用Python语言实现解决方案。同时，还应能够熟练配置和使用Python开发工具，并掌握正确的编码规范。
          </p>

          <p className={styles.noticeStrip}>
            请在课程开始前仔细阅读{' '}
            <Link to="/basic/" className={styles.noticeLink}>
              预学习
            </Link>{' '}
            的所有内容，完成 Python 和 VS Code 开发环境的搭建。
          </p>
        </div>

        <div className={styles.metaPanel}>
          <div className={styles.metaRow}>
            <svg
              className={styles.metaIcon}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 2" />
            </svg>
            <div className={styles.metaBody}>
              <span className={styles.metaLabel}>上课时间</span>
              <span className={styles.metaValue}>
                1—9节（10月15日、10月22日、11月5日、11月12日、11月19日）
              </span>
            </div>
          </div>

          <div className={styles.metaRow}>
            <svg
              className={styles.metaIcon}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 21s7-5.8 7-11a7 7 0 1 0-14 0c0 5.2 7 11 7 11Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            <div className={styles.metaBody}>
              <span className={styles.metaLabel}>上课地点</span>
              <span className={styles.metaValue}>临港一教407第三机房</span>
            </div>
          </div>

          <div className={styles.metaRow}>
            <svg
              className={styles.metaIcon}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
            </svg>
            <div className={styles.metaBody}>
              <span className={styles.metaLabel}>常用入口</span>
              <nav className={styles.quickLinks} aria-label="课程快捷入口">
                <Link to="/python/" className={styles.quickLink}>
                  Python 讲义
                </Link>
                <Link to="/lab/" className={styles.quickLink}>
                  课程实验
                </Link>
                <a
                  href="https://guileless-begonia-f0d3b4.netlify.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.quickLink}
                >
                  Python 实训助手
                </a>
                <Link to="/git/" className={styles.quickLink}>
                  Git 代码管理
                </Link>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CourseInfos;
