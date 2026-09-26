"use client";
import { useEffect, useState } from "react";

const ROLES = [
  "Full-Stack Engineer",
  "React Native Developer",
  "Flutter Developer",
  "AI Integration Builder",
  "B.Tech CSE Student",
];

export function useTypewriter(speed = 90, deleteSpeed = 45, pause = 2000) {
  const [text, setText] = useState("");
  const [idx, setIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = ROLES[idx];
    const delay = deleting
      ? deleteSpeed
      : charIdx === current.length
        ? pause
        : speed;
    const t = setTimeout(() => {
      if (!deleting) {
        if (charIdx === current.length) {
          setDeleting(true);
          return;
        }

        const nextCharIdx = charIdx + 1;
        setText(current.slice(0, nextCharIdx));
        setCharIdx(nextCharIdx);
        return;
      }

      const nextCharIdx = charIdx - 1;
      setText(current.slice(0, nextCharIdx));
      setCharIdx(nextCharIdx);
      if (nextCharIdx === 0) {
        setDeleting(false);
        setIdx((idx + 1) % ROLES.length);
      }
    }, delay);
    return () => clearTimeout(t);
  }, [charIdx, deleteSpeed, deleting, idx, pause, speed]);

  return text;
}
