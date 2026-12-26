"use client";
import { useEffect, useId, useRef } from "react";
import styles from "./Projects.module.css";

export default function ProjectModal({ project, onClose }) {
  const modalRef = useRef(null);
  const closeButtonRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    if (!project) return;

    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    const modal = modalRef.current;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab" || !modal) return;
      const focusable = modal.querySelectorAll(
        "a[href], button:not([disabled])",
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus?.();
    };
  }, [onClose, project]);

  if (!project) return null;

  return (
    <div className={styles.modalOverlay} onClick={onClose} role="presentation">
      <div
        ref={modalRef}
        className={styles.modal}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <header className={styles.modalHeader}>
          <div>
            <span
              className={`${styles.badge} ${project.badge ? styles.badgeBlue : ""}`}
            >
              {project.badge}
            </span>
            <h3 id={titleId} className={styles.title} style={{ marginTop: 8 }}>
              {project.title}
            </h3>
          </div>
          <button
            ref={closeButtonRef}
            className={styles.modalCloseBtn}
            onClick={onClose}
            aria-label="Close project details"
          >
            ×
          </button>
        </header>

        <div className={styles.modalBody}>
          <p className={styles.desc}>{project.description}</p>
          {project.details && (
            <p className={styles.desc} style={{ marginTop: "0.8rem" }}>
              {project.details}
            </p>
          )}

          {[
            ["The problem", project.problem],
            ["A hard decision", project.decision],
            ["The result", project.result],
          ].map(([heading, text]) =>
            text ? (
              <div key={heading} style={{ marginTop: "1rem" }}>
                <h4>{heading}</h4>
                <p className={styles.desc}>{text}</p>
              </div>
            ) : null,
          )}

          <div className={styles.modalTags}>
            {project.tags?.map((t) => (
              <span key={t} className={styles.tag}>
                {t}
              </span>
            ))}
          </div>

          <div style={{ marginTop: "1.2rem" }}>
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className={`${styles.linkBtn} ${styles.linkLive}`}
            >
              View Live Demo
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
