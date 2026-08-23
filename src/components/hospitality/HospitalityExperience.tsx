import Image from 'next/image';
import Link from 'next/link';
import Header from '../Header/Header';
import styles from './HospitalityExperience.module.css';

type Story = {
  tag: string;
  title: string;
  desc: string;
  quote: string;
  location: string;
  body: string;
  meta: string;
  image: string;
};

const stories: Story[] = [
  {
    tag: 'Hospitality / Coorg',
    title: 'Mirror House',
    desc: 'A compact retreat shaped around landscape, light and the experience of arriving somewhere completely different.',
    quote: '“It felt less like moving into a house and more like discovering a place.”',
    location: 'Coorg · Karnataka · India',
    body: 'Built around the landscape rather than against it, this project brings together compact modular construction, carefully framed views and a slower hospitality experience.',
    meta: 'Mountain Retreat',
    image: '/assets/about/IMG_20260813_132709.jpg',
  },
  {
    tag: 'Private Residence / Valley',
    title: 'The Valley House',
    desc: 'A quiet modular home where the architecture stays deliberately close to the terrain.',
    quote: '“The house became part of the landscape instead of competing with it.”',
    location: 'Western Ghats · India',
    body: 'The project focuses on a restrained footprint, generous openings and a warm interior material palette.',
    meta: 'Private Residence',
    image: '/assets/about/IMG_20260813_132728.jpg',
  },
  {
    tag: 'Hospitality / Forest',
    title: 'Forest Cabin',
    desc: 'A compact escape designed around the feeling of disappearing into the trees.',
    quote: '“Every window feels like a different piece of the forest.”',
    location: 'Munnar · Kerala · India',
    body: 'A hospitality-focused cabin designed for short stays, fast delivery and a strong connection to its surroundings.',
    meta: 'Hospitality',
    image: '/assets/about/IMG_20260813_132830.jpg',
  },
  {
    tag: 'Retreat / Lake',
    title: 'Lake House',
    desc: 'A weekend retreat where arrival, view and indoor-outdoor living become one experience.',
    quote: '“The first morning here was exactly what we imagined.”',
    location: 'Karnataka · India',
    body: 'The house uses a compact modular arrangement to maximise views while maintaining a calm, intimate interior.',
    meta: 'Retreat',
    image: '/assets/about/IMG_20260813_133034.jpg',
  },
  {
    tag: 'Signature / Coorg',
    title: 'Reflections',
    desc: 'A flagship retreat built around reflection, landscape and the feeling of stepping away.',
    quote: '“The experience starts before you even open the door.”',
    location: 'Coorg · Karnataka · India',
    body: 'A cinematic hospitality residence demonstrating how modular construction can support highly individual architectural experiences.',
    meta: 'Signature Stay',
    image: '/assets/about/Screenshot_2026-08-13-13-20-32-62_c37d74246d9c81aa0bb824b57eaf7062.jpg',
  },
  {
    tag: 'Hospitality / Hills',
    title: 'Hilltop Stay',
    desc: 'A small collection of rooms positioned to make the most of the horizon.',
    quote: '“The view became the architecture.”',
    location: 'Nilgiris · India',
    body: 'The project combines repeatable modular systems with site-specific orientation and hospitality requirements.',
    meta: 'Hillside Retreat',
    image: '/assets/projects/project-highlands.webp',
  },
];

const formatIndex = (index: number) => String(index + 1).padStart(2, '0');

export default function HospitalityExperience() {
  return (
    <main className={styles.hospitalityPage}>
      <Header />

      <section className={styles.hero}>
        <video
          className={styles.heroVideo}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        >
          <source src="/videos/hospitality-forest-fpv.mp4" type="video/mp4" />
        </video>
        <div className={styles.heroContent}>
          <div className={styles.eyebrow}>Hospitality / Client Stories</div>
          <h1>Spaces that stay with you.</h1>
          <p>
            Retreats, stays and modular hospitality spaces shaped with quiet
            luxury, natural light and a close relationship to place.
          </p>
        </div>
      </section>

      <section className={styles.storyList} aria-label="Hospitality stories">
        {stories.map((story, index) => {
          const isReversed = index % 2 === 1;

          return (
            <article
              className={`${styles.storySection} ${isReversed ? styles.reversed : ''}`}
              key={`${story.title}-${index}`}
            >
              <div className={styles.imagePanel}>
                <div className={styles.imageWrap}>
                  <Image
                    src={story.image}
                    alt={`${story.title} hospitality project`}
                    fill
                    sizes="(max-width: 900px) 92vw, 46vw"
                    className={styles.storyImage}
                  />
                </div>
              </div>

              <div className={styles.copyPanel}>
                <div className={styles.copyInner}>
                  <div className={styles.storyMeta}>
                    <span>{formatIndex(index)}</span>
                    <span>{story.tag}</span>
                  </div>
                  <h2>{story.title}</h2>
                  <p className={styles.description}>{story.desc}</p>
                  <blockquote>{story.quote}</blockquote>
                  <p className={styles.body}>{story.body}</p>
                  <div className={styles.location}>{story.location}</div>
                  <div className={styles.typeLabel}>{story.meta}</div>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      <section className={styles.end}>
        <div>
          <div className={styles.eyebrow}>Begin A Stay</div>
          <h2>Make space for something memorable.</h2>
          <p>Explore the projects, models and process behind these hospitality spaces.</p>
          <div className={styles.actions}>
            <Link href="/projects">View Projects</Link>
            <Link href="/process">See Process</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
