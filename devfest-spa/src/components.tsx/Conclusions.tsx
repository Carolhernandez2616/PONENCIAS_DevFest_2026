import { useGlobal } from "../context/GlobalContext";
import { SESSIONS } from "../data/sessions";
import { L } from "../data/i18n";
import MediaSlot from "./MediaSlot";

// Hilo conductor entre ponencias: un mensaje destacado por cada una (edítalos con tus propias palabras)
const THREADS: { icon: string; text: L }[] = [
  { icon: "🚀", text: { es: "Construir: todo gran agente empieza con buenas instrucciones y herramientas bien descritas. ¡Con Google ADK crear uno está al alcance de nuestras manos!", en: "Build: every great agent starts with good instructions and well-described tools. With Google ADK, creating one is within our reach!" } },
  { icon: "🔌", text: { es: "Conectar: las webs del futuro hablarán el idioma de los agentes con acciones tipadas, no solo píxeles. WebMCP nos mostró ese camino.", en: "Connect: the websites of the future will speak the agents' language with typed actions, not just pixels. WebMCP showed us the way." } },
  { icon: "🛡️", text: { es: "Controlar: seguridad, trazas y presupuesto cuidan a las personas y a los proyectos para que ningún agente se salga de control.", en: "Control: security, traces and budgets protect people and projects so no agent runs wild." } },
  { icon: "🎓", text: { es: "Enseñar: las skills transmiten buenas prácticas a los asistentes de código, y enseñar con claridad es un acto de cariño.", en: "Teach: skills pass good practices to coding assistants, and teaching clearly is an act of care." } },
];

// Mensaje final bajo las conclusiones
const CLOSING: { title: L; text: L } = {
  title: { es: "Qué bonito es aprender 💖", en: "How beautiful it is to learn 💖" },
  text: {
    es: "Cada charla, cada pregunta y cada persona que comparte lo que sabe nos recuerda que aprender es un regalo. Gracias a DevFest por regalarnos nuevas ideas, a quienes nos enseñaron con tanto cariño y a las personas con quienes vivimos esta experiencia. Seguimos curiosas, seguimos creciendo y seguimos creando. ✨",
    en: "Every talk, every question and every person who shares what they know reminds us that learning is a gift. Thank you to DevFest for sharing new ideas, to those who taught us so kindly and to the people we shared this experience with. We stay curious, we keep growing and we keep creating. ✨",
  },
};

export default function Conclusions() {
  const { t, loc } = useGlobal();
  return (
    <div className="container py-5">
      <h1 className="display-5 fw-bold mb-4 grad-text">{t("concTitle")}</h1>
      <div className="row g-5">
        <div className="col-lg-6 d-grid gap-3 align-content-start">
          {THREADS.map((th, i) => (
            <p key={i} className="thread-card" style={{ ["--accent" as string]: SESSIONS[i].color }}>
              <span className="thread-icon" aria-hidden="true">{th.icon}</span>
              <span>{loc(th.text)}</span>
            </p>
          ))}
        </div>
        <div className="col-lg-6"><MediaSlot id="end-video" /><MediaSlot id="end-image" /></div>
      </div>

      {/* Mensaje de cierre */}
      <section className="closing" aria-label={loc(CLOSING.title)}>
        <h2 className="display-6 fw-bold">{loc(CLOSING.title)}</h2>
        <p>{loc(CLOSING.text)}</p>
      </section>
    </div>
  );
}
