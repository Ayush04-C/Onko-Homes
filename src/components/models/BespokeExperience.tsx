"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import styles from "./BespokeExperience.module.css";

const journeyStages = [
  {
    short: "Land",
    title: "Read the land",
    copy: "Orientation, access, climate, views and the existing character of the place establish the first constraints.",
  },
  {
    short: "Brief",
    title: "Interpret the brief",
    copy: "The way you arrive, gather, withdraw and live becomes a spatial hierarchy rather than a list of rooms.",
  },
  {
    short: "Architecture",
    title: "Author the architecture",
    copy: "Form, material, light and landscape are resolved as one response—not assembled from a catalogue of options.",
  },
  {
    short: "Original home",
    title: "Arrive at one original",
    copy: "The result belongs to this client and this place: a singular OKNO home with no second edition.",
  },
] as const;

const commissions = [
  {
    name: "Project N",
    image: "/models/bespoke/project-n-v2.webp",
    alt: "Project N limestone exterior with an illuminated central glass gable",
    caption: "A familiar silhouette re-authored around a new central threshold.",
  },
  {
    name: "Suite Luma",
    image: "/models/bespoke/suite-luma-v2.webp",
    alt: "Suite Luma limestone pavilion in a tropical landscape at dusk",
    caption: "A low, quiet retreat drawn in dialogue with its landscape.",
  },
  {
    name: "Project K",
    image: "/models/bespoke/project-k-v2.webp",
    alt: "Project K courtyard exterior with deep timber roof planes",
    caption: "A courtyard composition shaped by procession, shelter and light.",
  },
] as const;

export default function BespokeExperience() {
  const journeyRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [activeStage, setActiveStage] = useState(0);
  const { scrollYProgress } = useScroll({
    target: journeyRef,
    offset: ["start start", "end end"],
  });
  const journeyProgress = useSpring(scrollYProgress, {
    stiffness: prefersReducedMotion ? 1000 : 110,
    damping: prefersReducedMotion ? 100 : 28,
    mass: prefersReducedMotion ? 0.1 : 0.35,
    restDelta: 0.0005,
    restSpeed: 0.0005,
  });
  const journeyPosition = useTransform(journeyProgress, [0, 1], [0, 3]);
  const progressScale = useTransform(journeyProgress, [0, 1], [0, 1]);

  useMotionValueEvent(journeyProgress, "change", (latest) => {
    const nextStage = Math.min(3, Math.max(0, Math.round(latest * 3)));
    setActiveStage((current) => (current === nextStage ? current : nextStage));
  });

  return (
    <MotionConfig reducedMotion="user">
    <main className={styles.page}>
      <header className={styles.header}>
        <Link href="/" className={styles.brand} aria-label="OKNO home">
          <span>OKNO</span>
          <small>MODHOMES</small>
        </Link>
        <nav aria-label="Models navigation">
          <Link href="/models">Models</Link>
          <Link href="/models/signature">Signature Models</Link>
          <Link href="/models/bespoke" aria-current="page">
            Bespoke
          </Link>
        </nav>
        <Link href="/enquiry" className={styles.headerEnquire}>
          Enquire <span aria-hidden="true">↗</span>
        </Link>
      </header>

      <section className={styles.hero}>
        <p className={styles.eyebrow}>
          Models / Bespoke
        </p>
        <h1>
          A home authored
          <br />
          from place.
        </h1>
        <p className={styles.heroCopy}>
          Bespoke begins with your land and a blank page. The architecture is
          commissioned around the conditions that already exist—and the life
          you intend to place there.
        </p>
        <a className={styles.scrollCue} href="#choose">
          Why Bespoke? <span aria-hidden="true">↓</span>
        </a>
      </section>

      <section className={styles.choice} id="choose" aria-labelledby="choice-title">
        <div className={styles.choiceHeading}>
          <p className={styles.eyebrow}>Why Bespoke, not a model?</p>
          <h2 id="choice-title">Choose the level of authorship your project needs.</h2>
        </div>
        <div className={styles.choiceSplit}>
          <article className={styles.signatureChoice}>
            <div className={styles.choiceTopline}>
              <span>Signature Models</span>
            </div>
            <h3>Begin with an authored OKNO model.</h3>
            <dl>
              <div><dt>Starting point</dt><dd>A resolved design</dd></div>
              <div><dt>Choice</dt><dd>Curated within a defined system</dd></div>
              <div><dt>Best when</dt><dd>You want a more direct route to OKNO</dd></div>
            </dl>
            <Link href="/models/signature">Explore Signature Models <span aria-hidden="true">↗</span></Link>
          </article>
          <article className={styles.bespokeChoice}>
            <div className={styles.choiceTopline}>
              <span>Bespoke</span>
            </div>
            <h3>Begin with your land and brief.</h3>
            <dl>
              <div><dt>Starting point</dt><dd>A specific place</dd></div>
              <div><dt>Choice</dt><dd>One commissioned response</dd></div>
              <div><dt>Best when</dt><dd>The site or ambition cannot be repeated</dd></div>
            </dl>
            <a href="#journey">Follow the Bespoke journey <span aria-hidden="true">↓</span></a>
          </article>
        </div>
      </section>

      <section className={styles.journey} id="journey" ref={journeyRef}>
        <div className={styles.journeySticky}>
          <div className={styles.journeyContent}>
            <div className={styles.journeyTopline}>
              <p>The Bespoke path</p>
            </div>

            <div className={styles.journeyLayout}>
              <div className={styles.journeyNarrative}>
                <div className={styles.stageRailShell}>
                  <span className={styles.stageFocusMark} aria-hidden="true" />
                  <ol className={styles.stageRail} aria-hidden="true">
                    {journeyStages.map((stage, index) => (
                      <JourneyRailStage
                        key={stage.short}
                        title={stage.title}
                        index={index}
                        position={journeyPosition}
                      />
                    ))}
                  </ol>
                  <div className={styles.verticalProgress} aria-hidden="true">
                    <motion.span style={{ scaleY: progressScale }} />
                  </div>
                </div>

                <span className={styles.srOnly} aria-live="polite">
                  {journeyStages[activeStage].title}. {journeyStages[activeStage].copy}
                </span>
                <div className={styles.stageCopy}>
                  <AnimatePresence initial={false} mode="wait">
                    <motion.p
                      key={journeyStages[activeStage].short}
                      aria-hidden="true"
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                    >
                      {journeyStages[activeStage].copy}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </div>

              <div className={styles.journeyMedia} aria-hidden="true">
                <div className={styles.journeyImages}>
                  <JourneyImage src="/models/bespoke/journey-land-v2.webp" progress={journeyProgress} range={[0, 0.18, 0.36]} first />
                  <JourneyImage src="/models/bespoke/journey-brief-v2.webp" progress={journeyProgress} range={[0.15, 0.34, 0.57]} />
                  <JourneyImage src="/models/bespoke/journey-architecture-v2.webp" progress={journeyProgress} range={[0.43, 0.66, 0.85]} />
                  <JourneyImage src="/models/bespoke/journey-original-v2.webp" progress={journeyProgress} range={[0.68, 0.88, 1]} final />
                </div>
                <div className={styles.journeyMediaShade} />
                <AnimatePresence initial={false} mode="wait">
                  <motion.div
                    className={styles.journeyMediaCaption}
                    key={journeyStages[activeStage].short}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <span>{journeyStages[activeStage].short}</span>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.difference}>
        <p className={styles.eyebrow}>The difference</p>
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          Bespoke starts where a model ends—with a site, a life and a question
          no existing plan can answer.
        </motion.h2>
        <div className={styles.differenceCopy}>
          <p>
            Every commission begins by reading what is already there:
            orientation, access, climate, landscape, regulation and the
            character of the place.
          </p>
          <p>
            The brief becomes architecture—not a list of options, but one
            coherent response shaped around how you want to arrive, gather,
            withdraw and live.
          </p>
        </div>
      </section>

      <section className={styles.commissions} aria-labelledby="commissions-title">
        <div className={styles.commissionIntro}>
          <p className={styles.eyebrow}>Selected commissions</p>
          <h2 id="commissions-title">Different places demand different answers.</h2>
        </div>
        {commissions.map((commission) => (
          <motion.figure
            key={commission.name}
            className={styles.commission}
            initial={{ opacity: 0, y: 72, clipPath: "inset(10% 0 0 0)" }}
            whileInView={{ opacity: 1, y: 0, clipPath: "inset(0% 0 0 0)" }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className={styles.commissionImage}>
              <Image src={commission.image} alt={commission.alt} fill sizes="100vw" className={styles.image} />
            </div>
            <figcaption>
              <h3>{commission.name}</h3>
              <p>{commission.caption}</p>
            </figcaption>
          </motion.figure>
        ))}
      </section>

      <section className={styles.enquire}>
        <h2>Have the land.<br />Need the home?</h2>
        <Link href="/enquiry">
          Share your land and brief <span aria-hidden="true">↗</span>
        </Link>
      </section>
    </main>
    </MotionConfig>
  );
}

function JourneyImage({
  src,
  progress,
  range,
  first = false,
  final = false,
}: {
  src: string;
  progress: MotionValue<number>;
  range: [number, number, number];
  first?: boolean;
  final?: boolean;
}) {
  const opacity = useTransform(
    progress,
    range,
    final ? [0, 1, 1] : first ? [1, 1, 0] : [0, 1, 0],
  );
  const scale = useTransform(progress, [range[0], range[2]], [1.055, 1]);

  return (
    <motion.div className={styles.journeyImage} style={{ opacity, scale }}>
      <Image src={src} alt="" fill loading="eager" sizes="100vw" className={styles.image} />
    </motion.div>
  );
}

function JourneyRailStage({
  title,
  index,
  position,
}: {
  title: string;
  index: number;
  position: MotionValue<number>;
}) {
  const y = useTransform(position, (latest) => `${(index - latest) * 100}%`);
  const opacity = useTransform(position, (latest) =>
    Math.max(0.12, 1 - Math.abs(index - latest) * 0.82),
  );
  const scale = useTransform(position, (latest) =>
    Math.max(0.965, 1 - Math.abs(index - latest) * 0.035),
  );

  return (
    <motion.li style={{ y, opacity, scale }}>
      <h2>{title}</h2>
    </motion.li>
  );
}
