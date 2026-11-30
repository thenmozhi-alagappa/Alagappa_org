import { useEffect, useState } from "react";

/**
 * Univet-style preloader: white screen, grey ring with spinning navy/gold arcs,
 * Alagappa "A" mark pulsing in the centre. Takes over from the inline boot
 * loader in index.html so there is no flash between HTML and React.
 */
export default function Preloader() {
  const [done, setDone] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    document.getElementById("boot-loader")?.remove();
    const minShow = new Promise((r) => setTimeout(r, 900));
    const loaded = new Promise((r) => {
      if (document.readyState === "complete") r();
      else window.addEventListener("load", r, { once: true });
    });
    const cap = new Promise((r) => setTimeout(r, 4000)); // never block longer than 4s
    Promise.race([Promise.all([minShow, loaded]), cap]).then(() => {
      setDone(true);
      setTimeout(() => setGone(true), 700);
    });
  }, []);

  if (gone) return null;
  return (
    <div className={`preloader ${done ? "done" : ""}`} role="status" aria-live="polite" aria-label="Loading Alagappa Group">
      <div className="loader-ring">
        <img src="/brand/mark.svg" alt="" />
      </div>
      <div className="loader-word">Alagappa <span>Group</span></div>
    </div>
  );
}
