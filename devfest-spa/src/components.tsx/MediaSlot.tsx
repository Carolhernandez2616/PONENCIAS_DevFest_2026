// Espacio reutilizable para imagen o video con marco degradado animado.
// - Si el archivo no existe, muestra un recuadro reservado donde se puede elegir uno.
// - Al hacer clic en una imagen se abre en grande (lightbox); se cierra con clic fuera, botón ✕ o la tecla Esc.
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { MEDIA_SLOTS } from "../data/media";
import { useGlobal } from "../context/GlobalContext";

export default function MediaSlot({ id, className = "" }: { id: string; className?: string }) {
  const { loc, t, mediaOverrides, setMedia } = useGlobal();
  const slot = MEDIA_SLOTS.find((s) => s.id === id);
  const [failed, setFailed] = useState(false);
  const [open, setOpen] = useState(false); // imagen ampliada

  // Mientras la imagen está ampliada: Esc la cierra y se bloquea el scroll de fondo
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [open]);

  if (!slot) return null;

  const src = mediaOverrides[id] ?? slot.src;
  const yt = src.match(/(?:youtu\.be\/|v=)([\w-]{11})/); // soporta enlaces de YouTube
  const label = loc(slot.label); // solo para accesibilidad (no se muestra)

  let content;
  if (yt) content = <iframe src={`https://www.youtube.com/embed/${yt[1]}`} title={label} allowFullScreen />;
  else if (!failed && slot.type === "image") content = (
    <img src={src} alt={label} className="zoomable" tabIndex={0} role="button" onClick={() => setOpen(true)}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setOpen(true); } }}
      onError={() => setFailed(true)} />
  );
  else if (!failed) content = <video src={src} controls preload="metadata" aria-label={label} onError={() => setFailed(true)} />;
  else content = (
    <label className="slot-empty" aria-label={label}>
      <strong>{slot.type === "image" ? t("slotImage") : t("slotVideo")}</strong>
      <small>{t("slotHint")}</small>
      <span className="btn btn-sm btn-glow mt-2">{t("choose")}</span>
      <input type="file" hidden accept={slot.type === "image" ? "image/*" : "video/*"}
        onChange={(e) => { const f = e.target.files?.[0]; if (f) { setMedia(id, URL.createObjectURL(f)); setFailed(false); } }} />
    </label>
  );

  return (
    <>
      <figure className={`slot slot-${slot.type} ${className}`}><div className="slot-frame">{content}</div></figure>
      {open && createPortal(
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={label} onClick={() => setOpen(false)}>
          <button className="lightbox-close btn btn-glow" onClick={() => setOpen(false)} aria-label={t("close")}>✕</button>
          <div className="lightbox-frame" onClick={(e) => e.stopPropagation()}>
            <img src={src} alt={label} />
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
