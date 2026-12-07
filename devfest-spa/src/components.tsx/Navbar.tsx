import { NavLink } from "react-router-dom";
import { useGlobal } from "../context/GlobalContext";
import { SESSIONS } from "../data/sessions";

export default function Navbar() {
  const { t, toggleLang, theme, toggleTheme, loc } = useGlobal();
  return (
    <nav className="navbar navbar-expand-lg site-nav sticky-top">
      <div className="container">
        <button className="navbar-toggler ms-auto" data-bs-toggle="collapse" data-bs-target="#nav" aria-label="Menu">
          <span className="navbar-toggler-icon" />
        </button>
        <div id="nav" className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-1">
            <li className="nav-item"><NavLink className="nav-link" to="/" end>{t("home")}</NavLink></li>
            {SESSIONS.map((s, i) => (
              <li className="nav-item" key={s.id}>
                <NavLink className="nav-link" to={`/sesion/${s.id}`} title={loc(s.title)}>
                  {t("talk")} {i + 1}
                </NavLink>
              </li>
            ))}
            <li className="nav-item"><NavLink className="nav-link" to="/conclusiones">{t("conclusions")}</NavLink></li>
            <li className="nav-item ms-lg-2">
              <button className="btn btn-sm btn-glow" onClick={toggleTheme}
                aria-label={theme === "light" ? "Modo oscuro" : "Modo claro"}>{theme === "light" ? "🌙" : "☀️"}</button>
            </li>
            <li className="nav-item"><button className="btn btn-sm btn-glow" onClick={toggleLang}>{t("lang")}</button></li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
