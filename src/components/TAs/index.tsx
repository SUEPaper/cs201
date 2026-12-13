import React, {type ReactNode} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';

import styles from '../HomepageFeatures/index.module.css';

interface TA {
  name: string;
  email: string;
  githubLabel: string;
  githubUrl: string;
  avatarPath: string;
  avatarPosition: string;
}

const TAS: TA[] = [
  {
    name: '李卉元',
    email: '1472927952@qq.com',
    githubLabel: 'lihuiyuan',
    githubUrl: 'https://github.com/huiyuan-li',
    avatarPath: '/img/lhy.jpg',
    avatarPosition: '50% 20%',
  },
  {
    name: '徐驰',
    email: '2389799176@qq.com',
    githubLabel: 'XxC-904',
    githubUrl: 'https://github.com/XxC-904',
    avatarPath: '/img/xc.jpg',
    avatarPosition: '50% 18%',
  },
  {
    name: '赵俊棋',
    email: '1134672109@qq.com',
    githubLabel: 'Thejunqi',
    githubUrl: 'https://github.com/Thejunqi',
    avatarPath: '/img/zjq.jpg',
    avatarPosition: '50% 24%',
  },
];

function TACard({ ta }: { ta: TA }): ReactNode {
  const avatarUrl = useBaseUrl(ta.avatarPath);

  return (
    <article className={styles.taCard}>
      <div className={`${styles.avatarFrame} ${styles.taAvatar}`}>
        <img
          src={avatarUrl}
          alt={ta.name}
          className={styles.avatarImg}
          style={{ objectPosition: ta.avatarPosition }}
          width={92}
          height={92}
        />
      </div>

      <h3 className={styles.personName}>{ta.name}</h3>

      <div className={styles.taDivider}>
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
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
            <a href={`mailto:${ta.email}`} className={styles.contactLink}>
              {ta.email}
            </a>
          </li>
          <li className={styles.detailItem}>
            <svg
              className={styles.detailIcon}
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
            </svg>
            <a
              href={ta.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactLink}
            >
              {ta.githubLabel}
            </a>
          </li>
        </ul>
      </div>
    </article>
  );
}

function TAs(): ReactNode {
  return (
    <section className={styles.section} aria-labelledby="tas-heading">
      <div className={styles.sectionHeader}>
        <h2 id="tas-heading" className={styles.sectionTitle}>
          助教
        </h2>
      </div>

      <div className={styles.taGrid}>
        {TAS.map((ta) => (
          <TACard key={ta.email} ta={ta} />
        ))}
      </div>
    </section>
  );
}

export default TAs;
