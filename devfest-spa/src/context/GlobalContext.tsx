// Context global: idioma (ES por defecto), tema claro/oscuro y archivos multimedia elegidos por el usuario.
import { createContext, useCallback, useContext, useEffect, useMemo, useState, ReactNode } from "react";
import { Lang, L, UI } from "../data/i18n";

type Theme = "light" | "dark";

interface GlobalState {
  lang: Lang;
  toggleLang: () => void;
  theme: Theme;
  toggleTheme: () => void;
  t: (key: string) => string;          // texto de interfaz
  loc: (text: L) => string;            // texto localizado del contenido
  mediaOverrides: Record<string, string>;
  setMedia: (id: string, src: string) => void; // vista previa local de un archivo
}

const GlobalContext = createContext<GlobalState | null>(null);

/** Tema inicial: el guardado por la usuaria o, si no hay, el del sistema. */
function initialTheme(): Theme {
  try {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") return saved;
  } catch { /* sin acceso a localStorage */ }
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function GlobalProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("es");
  const [theme, setTheme] = useState<Theme>(initialTheme);
  const [mediaOverrides, setOverrides] = useState<Record<string, string>>({});

  // Aplica el tema al <html>: Bootstrap 5.3 lo lee con data-bs-theme
  useEffect(() => {
    document.documentElement.setAttribute("data-bs-theme", theme);
    try { localStorage.setItem("theme", theme); } catch { /* ignorar */ }
  }, [theme]);

  const toggleLang = useCallback(() => setLang((l) => (l === "es" ? "en" : "es")), []);
  const toggleTheme = useCallback(() => setTheme((m) => (m === "light" ? "dark" : "light")), []);
  const setMedia = useCallback((id: string, src: string) => setOverrides((m) => ({ ...m, [id]: src })), []);

  const value = useMemo<GlobalState>(() => ({
    lang, toggleLang, theme, toggleTheme, mediaOverrides, setMedia,
    t: (key) => UI[lang][key] ?? key,
    loc: (text) => text[lang],
  }), [lang, toggleLang, theme, toggleTheme, mediaOverrides, setMedia]);

  return <GlobalContext.Provider value={value}>{children}</GlobalContext.Provider>;
}

/** Hook de acceso al context global. */
export function useGlobal() {
  const ctx = useContext(GlobalContext);
  if (!ctx) throw new Error("useGlobal debe usarse dentro de <GlobalProvider>");
  return ctx;
}
