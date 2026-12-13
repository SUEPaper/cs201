import React, {type ReactNode} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';

import styles from '../HomepageFeatures/index.module.css';

interface Maintainer {
  name: string;
  role: string;
  email: string;
  githubLabel: string;
  githubUrl: string;
  avatarPath: string;
  avatarPosition: string;
}

const MAINTAINERS: Maintainer[] = [
  {
    name: '章海文',
    role: '课程网站开发与维护',
    email: 'haiwensummer@gmail.com',
    githubLabel: 'HaiwenZhang',
    githubUrl: 'https://github.com/HaiwenZhang',
    avatarPath: '/img/haiwen.jpg',
    avatarPosition: '50% 22%',
  },
];

function MaintainerCard({ person }: { person: Maintainer }): ReactNode {
  const avatarUrl = useBaseUrl(person.avatarPath);

  return (
    <article className={styles.maintainerBar}>
      <div className={styles.maintainerIdentity}>
        <div className={`${styles.avatarFrame} ${styles.maintainerAvatar}`}>
          <img
            src={avatarUrl}
            alt={person.name}
            className={styles.avatarImg}
            style={{ objectPosition: person.avatarPosition }}
            width={76}
            height={76}
          />
        </div>

        <div>
          <h3 className={styles.personName}>{person.name}</h3>
          <p className={styles.maintainerRole}>{person.role}</p>
        </div>
      </div>

      <div className={styles.maintainerContacts}>
        <div className={styles.detailItem}>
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
          <a href={`mailto:${person.email}`} className={styles.contactLink}>
            {person.email}
          </a>
        </div>

        <div className={styles.detailItem}>
          <svg
            className={styles.detailIcon}
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
          </svg>
          <a
            href={person.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.contactLink}
          >
            {person.githubLabel}
          </a>
        </div>
      </div>
    </article>
  );
}

function Maintainers(): ReactNode {
  return (
    <section className={styles.section} aria-labelledby="maintainers-heading">
      <div className={styles.sectionHeader}>
        <h2 id="maintainers-heading" className={styles.sectionTitle}>
          课程维护
        </h2>
      </div>

      {MAINTAINERS.map((person) => (
        <MaintainerCard key={person.email} person={person} />
      ))}
    </section>
  );
}

export default Maintainers;
