import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useSearchParams } from "react-router-dom";
import { MagnifyingGlassPlus } from "@phosphor-icons/react/dist/csr/MagnifyingGlassPlus";
import { X } from "@phosphor-icons/react/dist/csr/X";
import { CaretLeft } from "@phosphor-icons/react/dist/csr/CaretLeft";
import { CaretRight } from "@phosphor-icons/react/dist/csr/CaretRight";
import { Images } from "@phosphor-icons/react/dist/csr/Images";
import { SquaresFour } from "@phosphor-icons/react/dist/csr/SquaresFour";
import { MapPin } from "@phosphor-icons/react/dist/csr/MapPin";
import { PageBanner, SectionTitle, Reveal, Img, Button } from "@/components/ui";
import { albums, galleryItems, albumCounts } from "@/data/gallery";
import "./gallery.css";

const BATCH = 24;

export default function Gallery() {
  const [params, setParams] = useSearchParams();
  const albumParam = params.get("album");
  const active = albums.some((a) => a.id === albumParam) ? albumParam : "all";
  const activeAlbum = albums.find((a) => a.id === active);

  const items = useMemo(
    () => (active === "all" ? galleryItems : galleryItems.filter((i) => i.album === active)),
    [active]
  );

  const [visible, setVisible] = useState(BATCH);
  const [lightbox, setLightbox] = useState(null); // index into `items`

  // Reset paging whenever the album changes
  useEffect(() => { setVisible(BATCH); }, [active]);

  const selectAlbum = (id) => {
    const next = new URLSearchParams(params);
    if (id === "all") next.delete("album"); else next.set("album", id);
    setParams(next, { replace: true, preventScrollReset: true });
  };

  const filters = [
    { id: "all", label: "All Photos", count: galleryItems.length },
    ...albums.filter((a) => albumCounts[a.id]).map((a) => ({ id: a.id, label: a.label, count: albumCounts[a.id] })),
  ];

  const shown = items.slice(0, visible);

  return (
    <>
      <PageBanner
        title="Gallery"
        subtitle="Moments from classrooms, campuses, camps and celebrations across the Alagappa family of institutions."
        image="/media/umayal-birthday/04-xl.webp"
      />

      <section className="section gl-section">
        <div className="container">
          <Reveal>
            <SectionTitle
              center
              sub="Moments & Memories"
              title={<>Life Across <em>Alagappa</em></>}
              desc="Browse photographs from our schools, colleges and academies in Karaikudi and Chennai. Pick an album, then tap any photo to view it full size."
            />
          </Reveal>

          <Reveal className="gl-filters">
            <div className="tabs" role="toolbar" aria-label="Albums">
              {filters.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={active === f.id}
                  className={`tab-btn ${active === f.id ? "active" : ""}`}
                  onClick={() => selectAlbum(f.id)}
                >
                  {f.id === "all" && <SquaresFour size={16} weight="bold" />}
                  {f.label}
                  <span className="count">{f.count}</span>
                </button>
              ))}
            </div>
          </Reveal>

          <div className="gl-head" aria-live="polite">
            <div>
              <h3 className="gl-head-title">{activeAlbum ? activeAlbum.label : "All Photos"}</h3>
              <p className="gl-head-sub">
                {activeAlbum ? (
                  <><MapPin size={15} weight="fill" /> {activeAlbum.desc}</>
                ) : (
                  <><Images size={15} weight="fill" /> {albums.length} albums from across the group</>
                )}
              </p>
            </div>
            <span className="badge">{items.length} photos</span>
          </div>

          <div className="gl-masonry" key={active}>
            {shown.map((item, i) => (
              <button
                key={item.src}
                type="button"
                className="gl-tile"
                style={{ animationDelay: `${(i % BATCH) * 30}ms` }}
                onClick={() => setLightbox(i)}
                aria-label={`Open photo: ${item.title} — ${item.albumLabel}`}
              >
                <Img
                  fit="natural"
                  src={item.thumb}
                  alt={`${item.title} — ${item.albumLabel}`}
                  width={item.w}
                  height={item.h}
                  style={{ aspectRatio: `${item.w} / ${item.h}` }}
                />
                <span className="gl-overlay" aria-hidden="true">
                  <span className="gl-zoom"><MagnifyingGlassPlus size={22} weight="bold" /></span>
                  <span className="gl-cap">
                    <strong>{item.title}</strong>
                    {active === "all" && <small>{item.albumLabel}</small>}
                  </span>
                </span>
              </button>
            ))}
          </div>

          <div className="gl-more">
            <p className="gl-more-count">
              Showing <b>{shown.length}</b> of <b>{items.length}</b> photos
            </p>
            <div className="gl-progress" aria-hidden="true">
              <span style={{ width: `${(shown.length / items.length) * 100}%` }} />
            </div>
            {visible < items.length && (
              <Button variant="primary" onClick={() => setVisible((v) => v + BATCH)}>
                Load more photos
              </Button>
            )}
          </div>
        </div>
      </section>

      {lightbox !== null && items[lightbox] && (
        <Lightbox
          items={items}
          index={lightbox}
          onIndex={(i) => {
            setLightbox(i);
            // Keep the grid in sync so the tile behind is loaded when closing
            if (i >= visible) setVisible(Math.ceil((i + 1) / BATCH) * BATCH);
          }}
          onClose={() => setLightbox(null)}
        />
      )}
    </>
  );
}

function Lightbox({ items, index, onIndex, onClose }) {
  const item = items[index];
  const total = items.length;
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const touch = useRef(null);
  const [loaded, setLoaded] = useState(false);

  const go = useCallback((d) => onIndex((index + d + total) % total), [index, total, onIndex]);

  // Focus management + scroll lock
  useEffect(() => {
    const prevFocus = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      if (prevFocus && prevFocus.focus) prevFocus.focus();
    };
  }, []);

  // Keyboard: arrows, escape, focus trap
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") { e.preventDefault(); onClose(); }
      else if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
      else if (e.key === "Tab" && dialogRef.current) {
        const f = dialogRef.current.querySelectorAll("button");
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        else if (!dialogRef.current.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  // Preload neighbours for snappy navigation
  useEffect(() => {
    setLoaded(false);
    [1, -1].forEach((d) => {
      const n = items[(index + d + total) % total];
      if (n) { const im = new Image(); im.src = n.src; }
    });
  }, [index, items, total]);

  const onTouchStart = (e) => { const t = e.touches[0]; touch.current = { x: t.clientX, y: t.clientY }; };
  const onTouchEnd = (e) => {
    if (!touch.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touch.current.x;
    const dy = t.clientY - touch.current.y;
    touch.current = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
  };

  return createPortal(
    <div
      ref={dialogRef}
      className="lightbox gl-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`Photo viewer: ${item.title}`}
      onClick={(e) => { if (e.target === e.currentTarget || e.target.classList.contains("gl-lb-stage")) onClose(); }}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <span className="gl-lb-count" aria-live="polite">{index + 1} / {total}</span>
      <button ref={closeRef} type="button" className="lightbox-btn lightbox-close" onClick={onClose} aria-label="Close viewer (Esc)">
        <X size={24} weight="bold" />
      </button>
      {total > 1 && (
        <>
          <button type="button" className="lightbox-btn lightbox-prev" onClick={() => go(-1)} aria-label="Previous photo">
            <CaretLeft size={24} weight="bold" />
          </button>
          <button type="button" className="lightbox-btn lightbox-next" onClick={() => go(1)} aria-label="Next photo">
            <CaretRight size={24} weight="bold" />
          </button>
        </>
      )}
      <div className="gl-lb-stage">
        {!loaded && <span className="gl-lb-spinner" aria-hidden="true" />}
        <img
          key={item.src}
          src={item.src}
          alt={`${item.title} — ${item.albumLabel}`}
          className={loaded ? "is-loaded" : ""}
          onLoad={() => setLoaded(true)}
          onError={() => setLoaded(true)}
          draggable="false"
        />
      </div>
      <div className="lightbox-cap">
        <strong>{item.title}</strong>
        <span>{item.sub}</span>
      </div>
    </div>,
    document.body
  );
}
