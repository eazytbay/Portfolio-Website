import Link from 'next/link';
import Image from 'next/image';
import styles from '../styles/Home.module.css';

export default function Home() {
  return (
    <section className={styles.hero}>
      <div className={styles.text}>
        <p className={styles.greeting}>Hello, Welcome to a world of Endless opportunities. I am</p>
        <h1>Ezekiel Folarin</h1>
        <h2>Full Stack Developer / Software Engineer</h2>
        <p>
          I build responsive websites and web applications using HTML, CSS,
          JavaScript, React, TypeScript and Next.js.
        </p>

        <div className={styles.buttons}>
          <Link href="/projects" className={styles.primaryBtn}>
            View My Projects
          </Link>
          <Link href="/contact" className={styles.secondaryBtn}>
            Contact Me
          </Link>
        </div>
      </div>

      <div className={styles.imageBox}>
        <Image
          src="/profile.jpeg"
          alt="Profile picture of Ezekiel Folarin"
          width={320}
          height={320}
          className={styles.profileImage}
        />
      </div>
    </section>
  );
}