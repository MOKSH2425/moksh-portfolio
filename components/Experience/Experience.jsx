"use client";
import { EXPERIENCE } from "@/constants/index";
import { useReveal } from "@/hooks/useGSAP";
import SectionBadge from "@/components/ui/SectionBadge/SectionBadge";
import styles from "./Experience.module.css";

export default function Experience() {
  const headRef = useReveal({ from: { opacity: 0, y: 36 }, stagger: 0.1 });
  const entriesRef = useReveal({
    from: { opacity: 0, y: 40 },
    stagger: 0.16,
    start: "top 86%",
  });

  return (
    <section className={`${styles.experience} section`} id="experience">
      <div className={styles.bgAccent} aria-hidden />
      <div className="container">
        <div ref={headRef} className={styles.head}>
          <SectionBadge>Experience</SectionBadge>
          <h2 className="sectionTitle">
            Work that <span className="gradText">shipped</span>
          </h2>
          <p className="sectionSub">
            Mobile products delivered from feature development through release
            and client handoff.
          </p>
        </div>

        <div ref={entriesRef} className={styles.timeline}>
          {EXPERIENCE.map(
            ({
              period,
              role,
              organization,
              summary,
              highlights,
              tags,
              storeUrl,
            }) => (
              <article key={role} className={styles.entry}>
                <div className={styles.marker} aria-hidden="true">
                  <span className={styles.dot} />
                  <span className={styles.line} />
                </div>

                <div className={`${styles.card} glassCard`}>
                  <div className={styles.cardTop}>
                    <span className={styles.period}>{period}</span>
                    <span className={styles.kind}>
                      {role.includes("Intern") ? "Internship" : "Freelance"}
                    </span>
                  </div>
                  <h3 className={styles.role}>{role}</h3>
                  <p className={styles.organization}>{organization}</p>
                  <p className={styles.summary}>{summary}</p>
                  <ul className={styles.highlights}>
                    {highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                  {storeUrl && (
                    <a
                      className={styles.storeLink}
                      href={storeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <i
                        className="fa-brands fa-google-play"
                        aria-hidden="true"
                      />
                      View on Google Play
                    </a>
                  )}
                  <div className={styles.tags}>
                    {tags.map((tag) => (
                      <span key={tag} className={styles.tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
