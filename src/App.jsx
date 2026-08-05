import { useEffect, useRef, useState } from "react";
import {
  FiArrowDownRight,
  FiArrowUpRight,
  FiCheck,
  FiCopy,
  FiDownload,
  FiLinkedin,
  FiLock,
  FiMail,
  FiMenu,
  FiX,
} from "react-icons/fi";
import {
  motion,
  MotionConfig,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import "./App.css";
import { portfolioData } from "./Data";

const { person, navigation, hero, principles, projects, experience, expertise, about } =
  portfolioData;

const revealTransition = { duration: 0.65, ease: [0.22, 1, 0.36, 1] };
const revealViewport = { once: true, amount: 0.2 };

function PageEffects() {
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(-400);
  const pointerY = useMotionValue(-400);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 24, mass: 0.3 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 24, mass: 0.3 });
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 130, damping: 28 });

  useEffect(() => {
    if (reduceMotion || window.matchMedia("(pointer: coarse)").matches) return undefined;
    const followPointer = (event) => {
      pointerX.set(event.clientX);
      pointerY.set(event.clientY);
    };
    window.addEventListener("pointermove", followPointer, { passive: true });
    return () => window.removeEventListener("pointermove", followPointer);
  }, [pointerX, pointerY, reduceMotion]);

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />
      {!reduceMotion && (
        <motion.div
          className="pointer-aura"
          aria-hidden="true"
          style={{ x: smoothX, y: smoothY }}
        />
      )}
    </>
  );
}

function updatePointerPosition(event) {
  const bounds = event.currentTarget.getBoundingClientRect();
  const x = event.clientX - bounds.left;
  const y = event.clientY - bounds.top;
  event.currentTarget.style.setProperty("--pointer-x", `${x}px`);
  event.currentTarget.style.setProperty("--pointer-y", `${y}px`);
}

function tiltProject(event) {
  if (window.matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches) return;
  const bounds = event.currentTarget.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
  event.currentTarget.style.setProperty("--rotate-x", `${y * -7}deg`);
  event.currentTarget.style.setProperty("--rotate-y", `${x * 7}deg`);
  updatePointerPosition(event);
}

function resetProjectTilt(event) {
  event.currentTarget.style.setProperty("--rotate-x", "0deg");
  event.currentTarget.style.setProperty("--rotate-y", "0deg");
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    const closeOnEscape = (event) => event.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.classList.remove("menu-open");
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  return (
    <motion.header
      className={`site-header ${menuOpen ? "menu-active" : ""}`}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="shell header-inner">
        <a className="wordmark" href="#top" aria-label={`${person.name}, back to top`}>
          PS<span>.</span>
        </a>

        <button
          className="menu-button"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>

        <nav
          className={`site-nav ${menuOpen ? "is-open" : ""}`}
          id="site-navigation"
          aria-label="Main navigation"
        >
          {navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
          {person.resumeUrl && (
            <a className="nav-resume" href={person.resumeUrl} target="_blank" rel="noreferrer">
              Resume <FiArrowUpRight />
            </a>
          )}
        </nav>
      </div>
    </motion.header>
  );
}

function SectionHeading({ index, eyebrow, title, description }) {
  return (
    <motion.div
      className="section-heading"
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={revealViewport}
      transition={revealTransition}
    >
      <div className="section-kicker">
        <span>{index}</span>
        <p>{eyebrow}</p>
      </div>
      <div>
        <h2>{title}</h2>
        {description && <p className="section-description">{description}</p>}
      </div>
    </motion.div>
  );
}

function Hero() {
  const reduceMotion = useReducedMotion();
  const heroRef = useRef(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(heroScroll, [0, 1], [0, reduceMotion ? 0 : 110]);
  const heroOpacity = useTransform(heroScroll, [0, 0.82], [1, 0.35]);
  const heroContainer = {
    hidden: {},
    visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.1, delayChildren: 0.15 } },
  };
  const heroItem = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 32 },
    visible: { opacity: 1, y: 0, transition: revealTransition },
  };
  const titleContainer = {
    hidden: {},
    visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.055 } },
  };
  const titleWord = {
    hidden: { y: reduceMotion ? 0 : "115%", rotate: reduceMotion ? 0 : 2 },
    visible: { y: 0, rotate: 0, transition: { duration: 0.78, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <motion.section
      className="hero shell"
      id="top"
      ref={heroRef}
      variants={heroContainer}
      initial="hidden"
      animate="visible"
    >
      <motion.div
        className="hero-glow"
        aria-hidden="true"
        animate={reduceMotion ? undefined : { x: [0, -18, 0], scale: [1, 1.07, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      >
        <motion.span
          animate={reduceMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
        />
      </motion.div>
      <motion.div className="hero-stage" style={{ y: heroY, opacity: heroOpacity }}>
        <motion.p className="hero-eyebrow" variants={heroItem}>{hero.eyebrow}</motion.p>
        <motion.h1 variants={titleContainer} aria-label={hero.title}>
          {hero.title.split(" ").map((word, index) => (
            <span className="hero-word-mask" aria-hidden="true" key={`${word}-${index}`}>
              <motion.span variants={titleWord}>{word}&nbsp;</motion.span>
            </span>
          ))}
        </motion.h1>
        <motion.div className="hero-bottom" variants={heroItem}>
          <p>{hero.summary}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">
              View selected work <FiArrowDownRight />
            </a>
            <a className="button button-secondary" href="#contact">
              <FiMail /> Start a conversation
            </a>
          </div>
        </motion.div>

        <motion.div className="principles" aria-label="Working principles" variants={heroItem}>
          {principles.map((principle, index) => (
            <div key={principle}>
              <span>0{index + 1}</span>
              <p>{principle}</p>
            </div>
          ))}
        </motion.div>
        <motion.div className="hero-scroll-cue" variants={heroItem} aria-hidden="true">
          <span>Scroll to explore</span>
          <motion.i
            animate={reduceMotion ? undefined : { y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </motion.div>
    </motion.section>
  );
}

function KineticMarquee() {
  const items = ["React engineering", "Product thinking", "Design systems", "Performance", "Interaction"];
  const group = items.map((item) => (
    <span className="marquee-item" key={item}>
      {item} <i aria-hidden="true" />
    </span>
  ));

  return (
    <div className="marquee" aria-label="React engineering, product thinking, design systems, performance, and interaction">
      <div className="marquee-track" aria-hidden="true">
        <div className="marquee-group">{group}</div>
        <div className="marquee-group">{group}</div>
      </div>
    </div>
  );
}

function Work() {
  return (
    <section className="section shell" id="work">
      <SectionHeading
        index="01"
        eyebrow="Selected work"
        title="A closer look at how I approach frontend products."
        description="A small selection of shipped interfaces. Each project is presented around the problem, contribution, and implementation - not just the screenshot."
      />

      <div className="project-list">
        {projects.map((project, index) => (
          <motion.article
            className={`project-card ${project.featured ? "is-featured" : ""}`}
            key={project.id}
            initial={{ opacity: 0, y: 54, clipPath: "inset(8% 0 8% 0 round 16px)" }}
            whileInView={{ opacity: 1, y: 0, clipPath: "inset(0% 0 0% 0 round 0px)" }}
            viewport={revealViewport}
            transition={{ ...revealTransition, delay: index * 0.05 }}
          >
            <motion.div
              className="project-media"
              onPointerMove={tiltProject}
              onPointerLeave={resetProjectTilt}
            >
              {project.image ? (
                project.liveUrl ? (
                  <a
                    className="project-visual-link"
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${project.name}`}
                  >
                    <img src={project.image} alt={project.imageAlt} loading="lazy" />
                  </a>
                ) : (
                  <img src={project.image} alt={project.imageAlt} loading="lazy" />
                )
              ) : (
                <div className={`project-placeholder tone-${project.visualTone}`} aria-hidden="true">
                  <motion.span
                    initial={{ scale: 0.82, rotate: -6 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={revealViewport}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {project.monogram}
                  </motion.span>
                  <motion.i
                    animate={{ rotate: 360 }}
                    transition={{ duration: 18, ease: "linear", repeat: Infinity }}
                  />
                </div>
              )}
              <span className="project-number">0{index + 1}</span>
            </motion.div>
            <div className="project-content">
              <p className="project-type">{project.type}</p>
              <h3>{project.name}</h3>
              <p className="project-context">{project.context}</p>
              <p>{project.description}</p>
              <div className="contribution">
                <span>Contribution</span>
                <p>{project.contribution}</p>
              </div>
              {project.impact && <p className="project-impact">{project.impact}</p>}
              <ul className="tag-list" aria-label={`${project.name} technologies`}>
                {project.technologies.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
              {project.liveUrl ? (
                <a className="text-link" href={project.liveUrl} target="_blank" rel="noreferrer">
                  Visit live project <FiArrowUpRight />
                </a>
              ) : (
                <span className="private-note"><FiLock /> {project.note}</span>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section shell" id="experience">
      <SectionHeading
        index="02"
        eyebrow="Experience"
        title="Building products through collaboration and careful execution."
      />

      <div className="experience-list">
        {experience.map((item) => (
          <motion.article
            className="experience-item"
            key={item.id}
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={revealViewport}
            transition={revealTransition}
          >
            <p className="experience-period">{item.period}</p>
            <div className="experience-role">
              <h3>{item.role}</h3>
              <p>{item.company}</p>
            </div>
            <div className="experience-detail">
              <p>{item.summary}</p>
              <ul>
                {item.highlights.map((highlight) => (
                  <li key={highlight}>
                    <FiCheck aria-hidden="true" /> <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function Expertise() {
  return (
    <section className="section shell" id="expertise">
      <SectionHeading
        index="03"
        eyebrow="Expertise"
        title="Skills organized around outcomes, not a wall of logos."
      />

      <div className="expertise-grid">
        {expertise.map((area, index) => (
          <motion.article
            className="expertise-card"
            key={area.title}
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5 }}
            viewport={revealViewport}
            transition={{ ...revealTransition, delay: index * 0.08 }}
            onPointerMove={updatePointerPosition}
          >
            <span>0{index + 1}</span>
            <h3>{area.title}</h3>
            <p>{area.description}</p>
            <ul>
              {area.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section shell about" id="about">
      <SectionHeading index="04" eyebrow="About" title={about.heading} />
      <motion.div
        className="about-copy"
        initial={{ opacity: 0, y: 34 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={revealViewport}
        transition={revealTransition}
      >
        {about.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </motion.div>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${person.email}`;
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="shell contact-inner">
        <p className="contact-kicker">Have a product or engineering challenge?</p>
        <motion.h2
          initial={{ opacity: 0, y: 42 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={revealViewport}
          transition={revealTransition}
        >
          Let's build something clear, useful, and built to last.
        </motion.h2>
        <div className="contact-actions">
          <a className="contact-link" href={`mailto:${person.email}`}>
            <FiMail /> Email me <FiArrowUpRight />
          </a>
          <button className="contact-link" type="button" onClick={copyEmail}>
            {copied ? <FiCheck /> : <FiCopy />} {copied ? "Email copied" : "Copy email"}
          </button>
          <a className="contact-link" href={person.linkedinUrl} target="_blank" rel="noreferrer">
            <FiLinkedin /> LinkedIn <FiArrowUpRight />
          </a>
          <a className="contact-link" href={person.resumeUrl} target="_blank" rel="noreferrer">
            <FiDownload /> Resume
          </a>
        </div>
        <p className="contact-privacy">Direct phone details are kept private. Email is the best first contact.</p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <p>&copy; {new Date().getFullYear()} {person.name}</p>
        <p>Designed and built with care.</p>
        <a href="#top">Back to top &uarr;</a>
      </div>
    </footer>
  );
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <PageEffects />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content">
        <Hero />
        <KineticMarquee />
        <Work />
        <Experience />
        <Expertise />
        <About />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}

export default App;
