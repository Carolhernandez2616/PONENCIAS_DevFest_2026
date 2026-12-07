import { Link } from "react-router-dom";
import { useGlobal } from "../context/GlobalContext";
import { SESSIONS } from "../data/sessions";
import MediaSlot from "./MediaSlot";

export default function Home() {
  const { t, loc } = useGlobal();
  return (
    <div className="container py-5">
      <section className="row g-5 align-items-center mb-5">
        <div className="col-lg-6">
          <h1 className="display-4 fw-bold grad-text">{t("heroTitle")}</h1>
          <p className="lead mt-3">{t("heroText")}</p>
          <MediaSlot id="home-image2" className="mt-4" />
        </div>
        <div className="col-lg-6"><MediaSlot id="home-image" className="slot-square" /></div>
      </section>

      {/* Lista de sesiones: la franja de color identifica cada informe en toda la SPA */}
      <section aria-label={t("sessions")}>
        {SESSIONS.map((s, i) => (
          <Link key={s.id} to={`/sesion/${s.id}`} className="session-row" style={{ ["--accent" as string]: s.color }}>
            <span className="session-n">{i + 1}</span>
            <span>
              <h2 className="h4 mb-1">{loc(s.title)}</h2>
              <span className="text-muted">{loc(s.subtitle)}</span>
            </span>
            <span className="session-go btn btn-glow">{t("read")}</span>
          </Link>
        ))}
      </section>
    </div>
  );
}
