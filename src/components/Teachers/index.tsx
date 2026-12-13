import React, {type ReactNode} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';

import styles from '../HomepageFeatures/index.module.css';

interface Teacher {
  name: string;
  officeHours: string;
  office: string;
  email: string;
  avatarPath: string;
}

const TEACHERS: Teacher[] = [
  {
    name: '孙园',
    officeHours: '周三 2:00-3:00pm',
    office: '临港B2楼A408室',
    email: 'combmathe@shiep.edu.cn',
    avatarPath: '/img/Earth.jpeg',
  },
  {
    name: '邓化宇',
    officeHours: '周三 2:00-3:00pm',
    office: '临港B2楼A412室',
    email: 'hydeng@shiep.edu.cn',
    avatarPath: '/img/Earth.jpeg',
  },
  {
    name: '张霞',
    officeHours: '周三 2:00-3:00pm',
    office: '临港B2楼A404室',
    email: 'zhx_f@126.com',
    avatarPath: '/img/Earth.jpeg',
  },
  {
    name: '管秋琴',
    officeHours: '周三 2:00-3:00pm',
    office: '临港B2楼A404室',
    email: 'qqguan80@126.com',
    avatarPath: '/img/Earth.jpeg',
  },
];

function TeacherCard({ teacher }: { teacher: Teacher }): ReactNode {
  const avatarUrl = useBaseUrl(teacher.avatarPath);

  return (
    <article className={styles.teacherCard}>
      <div className={`${styles.avatarFrame} ${styles.teacherAvatar}`}>
        <img
          src={avatarUrl}
          alt={teacher.name}
          className={styles.earthAvatarImg}
          width={72}
          height={72}
        />
      </div>

      <div className={styles.teacherInfo}>
        <h3 className={styles.personName}>{teacher.name}</h3>
        <ul className={styles.detailList}>
          <li className={styles.detailItem}>
            <svg
              className={styles.detailIcon}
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
            <span className={styles.detailText}>
              Office Hours：{teacher.officeHours}
            </span>
          </li>
          <li className={styles.detailItem}>
            <svg
              className={styles.detailIcon}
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
            <span className={styles.detailText}>{teacher.office}</span>
          </li>
          <li className={styles.detailItem}>
            <svg
              className={styles.detailIcon}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
            <a href={`mailto:${teacher.email}`} className={styles.contactLink}>
              {teacher.email}
            </a>
          </li>
        </ul>
      </div>
    </article>
  );
}

function Teachers(): ReactNode {
  return (
    <section className={styles.section} aria-labelledby="teachers-heading">
      <div className={styles.sectionHeader}>
        <h2 id="teachers-heading" className={styles.sectionTitle}>
          授课老师
        </h2>
      </div>

      <div className={styles.teacherGrid}>
        {TEACHERS.map((teacher) => (
          <TeacherCard key={teacher.email} teacher={teacher} />
        ))}
      </div>
    </section>
  );
}

export default Teachers;
