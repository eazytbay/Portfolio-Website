import Image from 'next/image';
import styles from '../styles/Projects.module.css';

export default function Projects({ projects }) {
  return (
    <section className={styles.page}>
      <h1>My Projects</h1>

      <div className={styles.grid}>
        {projects.map((project) => (
          <div key={project.id} className={styles.card}>
            <div className={styles.imageWrapper}>
              <Image
                src={project.image}
                alt={project.title}
                fill
                className={styles.cardImage}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>

            <h2>{project.title}</h2>
            <p>{project.description}</p>

            <a href={project.link} target="_blank" rel="noreferrer">
              View Project
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export async function getServerSideProps() {
  const projects = [
    {
      id: 1,
      title: 'Portfolio Website',
      description: 'A personal portfolio built with Next.js and CSS Modules.',
      image: '/project1.png',
      link: '#',
    },
    {
      id: 2,
      title: 'Movie App',
      description: 'A React movie app with filtering, routing, and trailers.',
      image: '/project2.png',
      link: 'https://github.com/eazytbay/Movie-App',
    },
    {
      id: 3,
      title: 'Todo App',
      description: 'A task manager built with React and Redux.',
      image: '/project3.png',
      link: 'https://github.com/eazytbay/Redux_todo_app',
    },
  ];

  return {
    props: {
      projects,
    },
  };
}