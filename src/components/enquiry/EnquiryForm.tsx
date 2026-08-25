import Image from 'next/image';
import { useEffect, useState, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import styles from './EnquiryForm.module.css';

interface EnquiryFormProps {
  isOpen: boolean;
}

export default function EnquiryForm({ isOpen }: EnquiryFormProps) {
  const [activeDoor, setActiveDoor] = useState(0);
  const [slideDirection, setSlideDirection] = useState(1);
  const screenRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const enquiries = [
    {
      title: 'A home of my own',
    },
    {
      title: 'A property that earns',
    },
    {
      title: 'Press & other',
    },
  ];

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      if (screenRef.current) {
        screenRef.current.scrollTop = 0;
      }
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const selectEnquiry = (index: number) => {
    if (index === activeDoor) return;
    setSlideDirection(index > activeDoor ? 1 : -1);
    setActiveDoor(index);
  };

  const renderFormFields = () => {
    if (activeDoor === 0) {
      return (
        <>
          <div className={styles.field}>
            <label htmlFor="personal-name">Name</label>
            <input id="personal-name" name="name" placeholder="Your name" />
          </div>
          <div className={styles.field}>
            <label htmlFor="personal-contact">Phone or email</label>
            <input id="personal-contact" name="contact" placeholder="How we reach you" />
          </div>
          <div className={styles.field}>
            <label htmlFor="personal-land">Where is the land?</label>
            <input id="personal-land" name="land" placeholder="District, state — or 'still looking'" />
          </div>
          <div className={styles.field}>
            <label htmlFor="personal-land-status">Land status</label>
            <select id="personal-land-status" name="landStatus">
              <option>I own it</option>
              <option>I&apos;m buying it</option>
              <option>I&apos;m still looking</option>
            </select>
          </div>
          <div className={styles.field}>
            <label htmlFor="personal-home-type">Home type</label>
            <select id="personal-home-type" name="homeType">
              <option>Cabins / villas</option>
              <option>Family home</option>
              <option>Hospitality</option>
              <option>Developer project</option>
            </select>
          </div>
          <div className={styles.field}>
            <label htmlFor="personal-timeline">Timeline</label>
            <select id="personal-timeline" name="timeline">
              <option>This year</option>
              <option>Next year</option>
              <option>Exploring</option>
            </select>
          </div>
          <button className={styles.submit} type="submit">Send enquiry →</button>
        </>
      );
    } else if (activeDoor === 1) {
      return (
        <>
          <div className={styles.field}>
            <label htmlFor="developer-name">Name &amp; Company</label>
            <input id="developer-name" name="nameAndCompany" placeholder="You, and the developing entity" />
          </div>
          <div className={styles.field}>
            <label htmlFor="developer-contact">Phone or email</label>
            <input id="developer-contact" name="contact" placeholder="How we reach you" />
          </div>
          <div className={styles.field}>
            <label htmlFor="developer-site">Site location</label>
            <input id="developer-site" name="site" placeholder="District, state" />
          </div>
          <div className={styles.field}>
            <label htmlFor="developer-programme">Programme</label>
            <select id="developer-programme" name="programme">
              <option>Cabins / villas</option>
              <option>Resort / Hotel</option>
              <option>Other</option>
            </select>
          </div>
          <div className={styles.field}>
            <label htmlFor="developer-keys">Keys planned</label>
            <select id="developer-keys" name="keys">
              <option>Up to 10</option>
              <option>10 - 25</option>
              <option>25+</option>
            </select>
          </div>
          <div className={styles.field}>
            <label htmlFor="developer-timeline">Timeline to revenue</label>
            <select id="developer-timeline" name="timeline">
              <option>This year</option>
              <option>Next year</option>
              <option>Exploring</option>
            </select>
          </div>
          <button className={styles.submit} type="submit">Request the deck →</button>
        </>
      );
    } else if (activeDoor === 2) {
      return (
        <>
          <div className={styles.field}>
            <label htmlFor="press-name">Name</label>
            <input id="press-name" name="name" placeholder="Your name" />
          </div>
          <div className={styles.field}>
            <label htmlFor="press-purpose">Publication or purpose</label>
            <input id="press-purpose" name="purpose" placeholder="Who you write for, or what this is about" />
          </div>
          <div className={styles.field}>
            <label htmlFor="press-contact">Phone or email</label>
            <input id="press-contact" name="contact" placeholder="How we reach you" />
          </div>
          <div className={styles.field}>
            <label htmlFor="press-nature">Nature</label>
            <select id="press-nature" name="nature">
              <option>Press feature</option>
              <option>Partnership</option>
              <option>Career</option>
              <option>Other</option>
            </select>
          </div>
          <button className={styles.submit} type="submit">Send →</button>
        </>
      );
    }
  };

  return (
    <section 
      className={`${styles.enquiryScreen} ${isOpen ? styles.open : ''}`} 
      id="screen"
      ref={screenRef}
    >
      <div className={styles.enquiryCamera}>
        <div className={styles.enquiryTop}>
          <div className={styles.enquiryHeader}>
            <div className={styles.eyebrow}>Begin a conversation</div>
            <h2>Tell us what you&apos;re building.</h2>
            <p>Choose the conversation that fits your project. We&apos;ll route your enquiry to the right person.</p>
          </div>

          <div className={styles.enquiryBody}>
            <figure className={styles.processFigure}>
              <div className={styles.processImage}>
                <Image
                  src="/models/bespoke/journey-brief-v2.webp"
                  alt="Architectural drawings and tactile material samples on a studio table"
                  fill
                  priority
                  sizes="(max-width: 900px) 100vw, 48vw"
                />
                <div className={styles.processSteps}>
                  <span>How a commission begins</span>
                  <ol>
                    <li>Land</li>
                    <li>Brief</li>
                    <li>Proposition</li>
                  </ol>
                </div>
              </div>
              <figcaption>Bring what you have: a place, an ambition, or simply the beginning of an idea.</figcaption>
            </figure>

            <div className={styles.formColumn}>
              <div className={styles.doors} role="tablist" aria-label="Enquiry type">
                {enquiries.map((enquiry, index) => (
                  <button
                    key={enquiry.title}
                    type="button"
                    role="tab"
                    aria-selected={activeDoor === index}
                    className={`${styles.door} ${activeDoor === index ? styles.active : ''}`}
                    onClick={() => selectEnquiry(index)}
                  >
                    <span className={styles.doorTitle}>{enquiry.title}</span>
                  </button>
                ))}
              </div>

              <div className={styles.formPanel}>
                <AnimatePresence initial={false} mode="popLayout" custom={slideDirection}>
                  <motion.div
                    className={styles.formSlide}
                    key={activeDoor}
                    custom={slideDirection}
                    variants={{
                      enter: (direction: number) => ({
                        x: prefersReducedMotion ? 0 : direction > 0 ? "115%" : "-115%",
                      }),
                      center: { x: 0 },
                      exit: (direction: number) => ({
                        x: prefersReducedMotion ? 0 : direction > 0 ? "-115%" : "115%",
                      }),
                    }}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.78,
                      ease: [0.76, 0, 0.24, 1],
                    }}
                  >
                    <form
                      className={styles.form}
                      aria-label={enquiries[activeDoor].title}
                      onSubmit={(e) => e.preventDefault()}
                    >
                      {renderFormFields()}
                    </form>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
