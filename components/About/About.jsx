"use client";
import TreePose from "./TreePose";
import Image from "next/image";
import { useReveal } from "@/hooks/useGSAP";
import SectionBadge from "@/components/ui/SectionBadge/SectionBadge";
import { SOCIALS } from "@/constants/index";
import styles from "./About.module.css";

const TRAITS = [
  "Production Delivery",
  "End-to-End Ownership",
  "Systems Thinking",
  "Cross-Platform",
  "Self-Directed Learner",
];

export default function About() {
  const leftRef = useReveal({ from: { opacity: 0, y: 34 }, stagger: 0.13 });
  const rightRef = useReveal({ from: { opacity: 0, y: 34 }, stagger: 0.11 });

  return (
    <section className={`${styles.about} section`} id="about">
      {/* Gradient transition from hero */}
      <div className={styles.topGrad} aria-hidden />

      <div className="container">
        <div className={styles.grid}>
          {/* ── Left ── */}
          <div ref={leftRef} className={styles.left}>
            <SectionBadge>About Me</SectionBadge>
            <h2 className="sectionTitle">
              Practice first,
              <br />
              <span className="gradText">then code</span>
            </h2>
            <p className={styles.bio}>
              Hey! I&apos;m <strong>Moksh Shah</strong>, a B.Tech CSE student
              (2027) at C.K. Pithawalla College of Engineering &amp; Technology
              in Surat, building products across web and mobile.
            </p>
            <p className={styles.bio}>
              I interned on the React Native expense-splitting app at KnotPaid
              and independently delivered Inventra, a Flutter inventory app. My
              work spans product UI, APIs, data, authentication, deployment, and
              Python-based ML and AI integration.
            </p>

            <TreePose />
            <p className={styles.bio}>
              Away from the keyboard, I have practised yoga for over 13 years,
              competed at state and national level and served as a competition
              judge. I also hold a degree in Ancient Yogic Science and Research
              from VNSGU.
            </p>

            <div className={styles.traits}>
              {TRAITS.map((t) => (
                <span key={t} className={styles.traitChip}>
                  {t}
                </span>
              ))}
            </div>

            <div className={styles.actions}>
              <a
                href="#contact"
                className="btnPrimary"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .querySelector("#contact")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Let&apos;s Connect <i className="fa-solid fa-arrow-right" />
              </a>
              <a
                href="/assets/CV_WEBDEV_MOKSH_FULLSTACK.pdf"
                className="btnGhost"
                download
              >
                Resume <i className="fa-solid fa-download" />
              </a>
            </div>
          </div>

          {/* ── Right ── */}
          <div ref={rightRef} className={styles.right}>
            {/* Photo card */}
            <div className={`${styles.photoCard} glassCard`}>
              <Image
                src="/assets/img/moksh.jpg"
                alt="Moksh Shah"
                className={styles.photo}
                width={900}
                height={675}
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
              <div className={styles.photoOrb} aria-hidden />
            </div>

            {/* Info cards */}
            <div className={styles.infoGrid}>
              {[
                {
                  icon: "fa-envelope",
                  label: "Email",
                  val: "shahmoksh7@gmail.com",
                },
                { icon: "fa-phone", label: "Phone", val: "+91 63534 44388" },
                {
                  icon: "fa-location-dot",
                  label: "Location",
                  val: "Surat, Gujarat",
                },
                {
                  icon: "fa-graduation-cap",
                  label: "Degree",
                  val: "B.Tech CSE — 2027",
                },
              ].map(({ icon, label, val }) => (
                <div key={label} className={`${styles.infoChip} glassCard`}>
                  <i className={`fa-solid ${icon} ${styles.infoIcon}`} />
                  <span className={styles.infoLabel}>{label}</span>
                  <span className={styles.infoVal}>{val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
