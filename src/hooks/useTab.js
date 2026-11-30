import { useSearchParams } from "react-router-dom";

/** Keeps the active tab in the ?tab= query string so nav dropdown links work. */
export function useTab(valid, fallback) {
  const [params, setParams] = useSearchParams();
  const raw = params.get("tab");
  const tab = valid.includes(raw) ? raw : fallback;
  const setTab = (t) => {
    const next = new URLSearchParams(params);
    next.set("tab", t);
    setParams(next, { replace: false, preventScrollReset: true });
  };
  return [tab, setTab];
}
