import styles from '../styles/Page.module.css';

export default function About() {
  return (
    <section className={styles.page}>
      <h1>About Me</h1>
      <p>
        I am a passionate developer who enjoys building clean, responsive,
        user-friendly websites and applications.
      </p>
      <p>
        My growing skills include HTML, CSS, JavaScript, React, Next.js, and
        modern frontend development practices.
      </p>
      <p>
        I love solving real-world problems with code and learning by building
        practical projects.
      </p>
    </section>
  );
}