"use client";
import { useEffect, useRef } from "react";
import { SOCIALS } from "@/constants/index";
import styles from "./Hero.module.css";

export default function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    (async () => {
      const { gsap } = await import("gsap");
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(`.${styles.badge}`, { opacity: 0, y: -16, duration: 0.6 }, 0.3)
        .from(
          `.${styles.heading}`,
          { opacity: 0, y: 60, duration: 1.0, stagger: 0.12 },
          0.5,
        )
        .from(`.${styles.sub}`, { opacity: 0, y: 24, duration: 0.7 }, 1.0)
        .from(`.${styles.actions}`, { opacity: 0, y: 20, duration: 0.6 }, 1.2)
        .from(
          `.${styles.statItem}`,
          { opacity: 0, y: 24, duration: 0.6, stagger: 0.08 },
          1.35,
        )
        .from(
          `.${styles.socialLink}`,
          { opacity: 0, x: 20, duration: 0.5, stagger: 0.07 },
          1.4,
        );
    })();
  }, []);

  const scrollTo = (id) =>
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className={styles.hero} id="home" ref={heroRef}>
      <div className={styles.heroShade} aria-hidden />
      <div className="breath" aria-hidden>
        <span /><span /><span />
      </div>

      <div className={`container ${styles.content}`}>
        {/* Availability badge */}
        <div className={styles.badge}>Web · Mobile · AI Integration</div>

        {/* Main heading */}
        <h1 className={styles.headingWrap}>
          <span className={styles.heading} style={{ fontSize: "clamp(2.4rem, 6vw, 4.6rem)" }}>
            I ship web and mobile
          </span>
          <span className={`${styles.heading} ${styles.headingName}`} style={{ fontSize: "clamp(2.4rem, 6vw, 4.6rem)" }}>
            products end to end.
          </span>
        </h1>

        <div className={styles.sub}>I&apos;m Moksh Shah, a full-stack developer in Surat.</div>

        <p className={styles.desc}>
          From interface and APIs to data, authentication and deployment,
          with Python-based machine learning experience.
        </p>

        {/* CTA buttons */}
        <div className={styles.actions}>
          <button className="btnPrimary" onClick={() => scrollTo("#projects")}>
            View Projects <i className="fa-solid fa-arrow-right" />
          </button>
          <button className="btnGhost" onClick={() => scrollTo("#contact")}>
            Get in Touch
          </button>
        </div>

        {/* Stats row */}
        <div className={styles.stats}>
          {[
            { val: "8+", label: "App Screens Shipped" },
            { val: "2", label: "Mobile Products" },
            { val: "13+", label: "Years of Yoga Practice" },
          ].map(({ val, label }) => (
            <div key={label} className={styles.statItem}>
              <span className={styles.statVal}>{val}</span>
              <span className={styles.statLabel}>{label}</span>
            </div>
          ))}
        </div>

        {/* Social links */}
        <div className={styles.socials}>
          {SOCIALS.map(({ icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className={styles.socialLink}
              aria-label={label}
            >
              <i className={icon} />
            </a>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <div className={styles.scrollCue}>
        <div className={styles.scrollBar} />
        <span>Scroll</span>
      </div>
    </section>
  );
}
