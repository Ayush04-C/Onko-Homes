"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import styles from "./ModelsEntry.module.css";

type PathName = "signature" | "bespoke";

const primaryNavigation = [
  { label: "Projects", href: "/projects" },
  { label: "Models", href: "/models", active: true },
  { label: "Hospitality", href: "/hospitality" },
  { label: "Process", href: "/process" },
  { label: "Sustainability", href: "/sustainability" },
  { label: "About", href: "/about" },
  { label: "Journal", href: "/journal" },
];

const introVariants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.18,
      staggerChildren: 0.09,
    },
  },
};

const introItemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function ModelsEntry() {
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const [intent, setIntent] = useState<PathName | null>(null);
  const [leavingFor, setLeavingFor] = useState<PathName | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenuButtonRef = useRef<HTMLButtonElement>(null);
  const navigationTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (menuOpen) {
      closeMenuButtonRef.current?.focus();
    }
  }, [menuOpen]);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      if (navigationTimer.current) clearTimeout(navigationTimer.current);
    };
  }, []);

  const beginPathTransition = (
    event: React.MouseEvent<HTMLAnchorElement>,
    path: PathName,
  ) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();
    const destination = `/models/${path}`;

    if (prefersReducedMotion) {
      router.push(destination);
      return;
    }

    setIntent(path);
    setLeavingFor(path);
    navigationTimer.current = setTimeout(() => router.push(destination), 640);
  };

  return (
    <main
      className={styles.page}
      data-intent={intent ?? "none"}
      data-leaving={leavingFor ?? "none"}
    >
      <motion.header
        className={styles.header}
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <Link href="/" className={styles.brand} aria-label="OKNO Modhomes home">
          <span className={styles.brandName}>OKNO</span>
          <span className={styles.brandDescriptor}>MODHOMES</span>
        </Link>

        <nav className={styles.desktopNavigation} aria-label="Primary navigation">
          {primaryNavigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={item.active ? styles.activeNavigationLink : undefined}
              aria-current={item.active ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className={styles.headerActions}>
          <Link href="/enquiry" className={styles.enquireLink}>
            <span>Enquire</span>
            <span aria-hidden="true">↗</span>
          </Link>
          <button
            type="button"
            className={styles.menuButton}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <span />
            <span />
          </button>
        </div>
      </motion.header>

      <motion.section
        className={styles.introduction}
        variants={introVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.p className={styles.overline} variants={introItemVariants}>
          Models · Signature &amp; Bespoke
        </motion.p>
        <motion.h1 variants={introItemVariants}>Two ways to own one.</motion.h1>
        <motion.p className={styles.introCopy} variants={introItemVariants}>
          One factory standard. Choose a resolved collection home, or begin with
          your land and a blank page.
        </motion.p>
      </motion.section>

      <section className={styles.paths} aria-label="Choose how to build your OKNO home">
        <Link
          href="/models/signature"
          className={`${styles.path} ${styles.signaturePath}`}
          aria-label="Enter the Signature Collection"
          onMouseEnter={() => !leavingFor && setIntent("signature")}
          onMouseLeave={() => !leavingFor && setIntent(null)}
          onFocus={() => !leavingFor && setIntent("signature")}
          onBlur={() => !leavingFor && setIntent(null)}
          onClick={(event) => beginPathTransition(event, "signature")}
        >
          <motion.div
            className={styles.imageLayer}
            animate={{ scale: intent === "signature" ? 1.035 : 1 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              src="/models/signature-entry.webp"
              alt="Forza home beside a tropical shoreline"
              fill
              sizes="(max-width: 760px) 100vw, 50vw"
              className={styles.pathImage}
              fetchPriority="high"
              loading="eager"
            />
          </motion.div>
          <div className={styles.signatureWash} />
          <PathContent
            number="01"
            collection="Signature Models"
            title="Signature"
            description="Eleven considered models. Clear specifications, known choices, and a home resolved before it reaches your land."
            action="Enter the collection"
            active={intent === "signature"}
          />
        </Link>

        <Link
          href="/models/bespoke"
          className={`${styles.path} ${styles.bespokePath}`}
          aria-label="Begin a Bespoke home"
          onMouseEnter={() => !leavingFor && setIntent("bespoke")}
          onMouseLeave={() => !leavingFor && setIntent(null)}
          onFocus={() => !leavingFor && setIntent("bespoke")}
          onBlur={() => !leavingFor && setIntent(null)}
          onClick={(event) => beginPathTransition(event, "bespoke")}
        >
          <motion.div
            className={styles.imageLayer}
            animate={{ scale: intent === "bespoke" ? 1.035 : 1 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              src="/models/bespoke-entry.webp"
              alt="Quiet contemporary home set within mature trees"
              fill
              sizes="(max-width: 760px) 100vw, 50vw"
              className={styles.pathImage}
            />
          </motion.div>
          <div className={styles.bespokeWash} />
          <PathContent
            number="02"
            collection="Bespoke"
            title="Bespoke"
            description="A one-of-one home shaped by the slope, light, trees, and the life you intend to place there."
            action="Begin a bespoke home"
            active={intent === "bespoke"}
          />
        </Link>
        <motion.div
          className={styles.seam}
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1.1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        />
      </section>

      <AnimatePresence>
        {leavingFor && (
          <motion.div
            key={leavingFor}
            className={`${styles.transitionVeil} ${styles[`${leavingFor}Veil`]}`}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.62, ease: [0.76, 0, 0.24, 1] }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="navigation-menu"
            className={styles.menuOverlay}
            role="dialog"
            aria-label="Site navigation"
            aria-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
          >
            <div className={styles.menuTopLine}>
              <span>Navigation</span>
              <button
                ref={closeMenuButtonRef}
                type="button"
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
              >
                Close
              </button>
            </div>
            <motion.nav
              className={styles.mobileNavigation}
              aria-label="Mobile navigation"
              initial="hidden"
              animate="visible"
              variants={introVariants}
            >
              {primaryNavigation.map((item, index) => (
                <motion.div key={item.label} variants={introItemVariants}>
                  <Link
                    href={item.href}
                    aria-current={item.active ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                  >
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

function PathContent({
  number,
  collection,
  title,
  description,
  action,
  active,
}: {
  number: string;
  collection: string;
  title: string;
  description: string;
  action: string;
  active: boolean;
}) {
  return (
    <motion.div
      className={styles.pathContent}
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: active ? -6 : 0 }}
      transition={{ duration: 0.72, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      <p className={styles.pathNumber}>
        <span>{number}</span>
        {collection}
      </p>
      <h2>{title}</h2>
      <p className={styles.pathDescription}>{description}</p>
      <span className={styles.pathAction}>
        {action}
        <span className={styles.actionArrow} aria-hidden="true">
          ↗
        </span>
      </span>
    </motion.div>
  );
}
