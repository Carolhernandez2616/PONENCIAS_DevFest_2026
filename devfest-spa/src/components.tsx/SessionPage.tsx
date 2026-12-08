import { Link, Navigate, useParams } from "react-router-dom";
import { useGlobal } from "../context/GlobalContext";
import { SESSIONS } from "../data/sessions";
import MediaSlot from "./MediaSlot";
import { MEDIA_SLOTS } from "../data/media";

export default function SessionPage() {
  const { id } = useParams();
  const { t, loc } = useGlobal();
  const idx = SESSIONS.findIndex((s) => s.id === id);
  if (idx < 0) return <Navigate to="/" replace />;
  const s = SESSIONS[idx];
  const prev = SESSIONS[idx - 1], next = SESSIONS[idx + 1];
  // Espacios pequeños (small1, small2...) al final de la columna
  const smallPhotos = MEDIA_SLOTS.filter((m) => m.id.startsWith(`${s.id}-small`));
  // Fotos extra (img4, img5...) que se muestran debajo del video
  const extraPhotos = MEDIA_SLOTS.filter((m) => new RegExp(`^${s.id}-img[4-9]$`).test(m.id));

  return (
    <article style={{ ["--accent" as string]: s.color }}>
      <header className="session-head">
        <div className="container">
          <h1 className="display-5 fw-bold">{loc(s.title)}</h1>
          <p className="lead mb-0">{loc(s.subtitle)}</p>
        </div>
      </header>

      <div className="container py-5">
        <div className="row g-5">
          <div className="col-lg-7 prose">
            <h2>{t("summary")}</h2>
            <p>{loc(s.summary)}</p>

            <h2>{loc(s.speaker.heading)}</h2>
            <div className="speaker">
              <span className="speaker-avatar" aria-hidden="true">{s.speaker.name.split(" ").slice(0, 2).map((w) => w[0]).join("")}</span>
              <div>
                <strong>{s.speaker.name}</strong>
                <div className="text-muted mb-2">{loc(s.speaker.role)}</div>
                <p className="mb-0">{loc(s.speaker.bio)}</p>
              </div>
            </div>

            <h2>{t("concepts")}</h2>
            <dl>
              {s.concepts.map((c) => (
                <div key={c.title.es} className="concept">
                  <dt>{loc(c.title)}</dt><dd>{loc(c.text)}</dd>
                </div>
              ))}
            </dl>

            <h2>{t("code")}</h2>
            <pre className="code" data-lang={s.lang}><code>{s.code}</code></pre>

            <h2>{t("takeaways")}</h2>
            <div className="d-grid gap-3">{s.takeaways.map((k) => <p className="takeaway" key={k.es}>{loc(k)}</p>)}</div>

            <h2>{t("stack")}</h2>
            <p className="d-flex flex-wrap gap-2">{s.stack.map((x) => <span className="tag" key={x}>{x}</span>)}</p>
          </div>

          {/* 4 espacios multimedia por sesión: 3 imágenes + 1 video */}
          <aside className="col-lg-5">
            <div className="media-stack">
              {/* Arriba: dos imágenes lado a lado */}
              <div className="media-pair">
                <MediaSlot id={`${s.id}-img1`} />
                <MediaSlot id={`${s.id}-img2`} />
              </div>
              <MediaSlot id={`${s.id}-img3`} />
              {/* Abajo: el video */}
              <MediaSlot id={`${s.id}-video`} />
              {/* Debajo del video: más espacios para fotos */}
              {extraPhotos.map((m) => <MediaSlot key={m.id} id={m.id} />)}
              {/* Al final: espacios pequeños en fila */}
              {smallPhotos.length > 0 && (
                <div className="media-small">
                  {smallPhotos.map((m) => <MediaSlot key={m.id} id={m.id} />)}
                </div>
              )}
            </div>
          </aside>
        </div>

        <nav className="d-flex justify-content-between mt-5">
          {prev ? <Link className="btn btn-glow" to={`/sesion/${prev.id}`}>‹ {t("prev")}</Link> : <span />}
          {next
            ? <Link className="btn btn-glow" to={`/sesion/${next.id}`}>{t("next")} ›</Link>
            : <Link className="btn btn-glow" to="/conclusiones">{t("conclusions")} ›</Link>}
        </nav>
      </div>
    </article>
  );
}
