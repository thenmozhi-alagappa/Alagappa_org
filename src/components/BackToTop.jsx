import { useEffect, useState } from "react";
import { ArrowUp } from "@phosphor-icons/react/dist/csr/ArrowUp";

export default function BackToTop() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setP(h > 0 ? window.scrollY / h : 0);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const C = 2 * Math.PI * 27;
  return (
    <button className={`to-top ${p > 0.06 ? "show" : ""}`} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top">
      <svg className="progress" viewBox="0 0 60 60" aria-hidden="true">
        <circle cx="30" cy="30" r="27" strokeDasharray={C} strokeDashoffset={C * (1 - p)} />
      </svg>
      <ArrowUp size={20} weight="bold" />
    </button>
  );
}
