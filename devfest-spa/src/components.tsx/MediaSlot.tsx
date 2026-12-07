// Espacio reutilizable para imagen o video con marco degradado animado.
// Si el archivo no existe, muestra un recuadro reservado donde se puede elegir uno.
import { useState } from "react";
import { MEDIA_SLOTS } from "../data/media";
import { useGlobal } from "../context/GlobalContext";

export default function MediaSlot({ id, className = "" }: { id: string; className?: string }) {
  const { loc, t, mediaOverrides, setMedia } = useGlobal();
  const slot = MEDIA_SLOTS.find((s) => s.id === id);
  const [failed, setFailed] = useState(false);
  if (!slot) return null;

  const src = mediaOverrides[id] ?? slot.src;
  const yt = src.match(/(?:youtu\.be\/|v=)([\w-]{11})/); // soporta enlaces de YouTube
  const label = loc(slot.label); // solo para accesibilidad (no se muestra)

  let content;
  if (yt) content = <iframe src={`https://www.youtube.com/embed/${yt[1]}`} title={label} allowFullScreen />;
  else if (!failed && slot.type === "image") content = <img src={src} alt={label} onError={() => setFailed(true)} />;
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
  return <figure className={`slot slot-${slot.type} ${className}`}><div className="slot-frame">{content}</div></figure>;
}
