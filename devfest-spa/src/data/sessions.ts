// Contenido de los 4 informes. Edita aquí los textos con los datos reales de cada charla.
import { L } from "./i18n";

export interface Session {
  id: string; color: string; title: L; subtitle: L; summary: L;
  speaker: { heading: L; name: string; role: L; bio: L };
  concepts: { title: L; text: L }[]; takeaways: L[]; stack: string[]; lang: string; code: string;
}

export const SESSIONS: Session[] = [
  {
    id: "s1", color: "#ec4899",
    title: { es: "Del prompt al sistema: construye y orquesta agentes con Google ADK", en: "From prompt to system: build and orchestrate agents with Google ADK" },
    subtitle: { es: "Del prototipo al agente desplegado", en: "From prototype to deployed agent" },
    summary: { es: "Explicó cómo pasar de prompts aislados a sistemas estructurados usando el Agent Development Kit (ADK) de Google. Se enfocó en cómo diseñar agentes con estado que delegan tareas a sub-agentes (orquestación secuencial, paralela y jerárquica), conectan APIs de forma controlada y aplican pruebas deterministas y trazabilidad antes de salir a producción.", en: "She explained how to move from isolated prompts to structured systems using Google's Agent Development Kit (ADK). She focused on designing stateful agents that delegate tasks to sub-agents (sequential, parallel and hierarchical orchestration), connect APIs in a controlled way, and apply deterministic tests and traceability before going to production." },
    speaker: { heading: { es: "Sobre la ponente", en: "About the speaker" }, name: "Mayra Alejandra Rodríguez Maldonado", role: { es: "Senior Software Engineer (SSE) · Google Developer Expert (GDE)", en: "Senior Software Engineer (SSE) · Google Developer Expert (GDE)" }, bio: { es: "Ingeniera de software especializada en arquitectura moderna, ecosistemas en la nube e integración de inteligencia artificial aplicada. Su trabajo se centra en convertir modelos generativos en sistemas escalables y listos para producción. Además, participa activamente como conferencista y mentora técnica en comunidades de desarrollo en Latinoamérica, promoviendo buenas prácticas de ingeniería con tecnologías de Google.", en: "Software engineer specialized in modern architecture, cloud ecosystems and applied AI integration. Her work focuses on turning generative models into scalable, production-ready systems. She is also an active speaker and technical mentor in developer communities across Latin America, promoting good engineering practices with Google technologies." } },
    concepts: [
      { title: { es: "Agente y herramientas", en: "Agent and tools" }, text: { es: "Un agente combina modelo, instrucciones y herramientas; las funciones Python se exponen como tools.", en: "An agent combines a model, instructions and tools; Python functions are exposed as tools." } },
      { title: { es: "Orquestación multiagente", en: "Multi-agent orchestration" }, text: { es: "Orquestación secuencial, paralela y jerárquica: los agentes delegan tareas a sub-agentes.", en: "Sequential, parallel and hierarchical orchestration: agents delegate tasks to sub-agents." } },
      { title: { es: "Sesiones y memoria", en: "Sessions and memory" }, text: { es: "El estado de la conversación se guarda en sesiones y se puede ampliar con memoria de largo plazo.", en: "Conversation state lives in sessions and can be extended with long-term memory." } },
      { title: { es: "Prueba y despliegue", en: "Testing and deployment" }, text: { es: "Pruebas deterministas y trazabilidad antes de salir a producción; la interfaz adk web ayuda a depurar.", en: "Deterministic tests and traceability before production; the adk web UI helps with debugging." } },
    ],
    takeaways: [
      { es: '✨ ¡Qué emoción descubrir que un agente nace de instrucciones claras y pocas herramientas bien descritas! Gracias a Google ADK, crear uno dejó de parecerme magia y ahora siento que puedo construirlo yo.', en: '✨ How exciting to discover that an agent starts with clear instructions and a few well-described tools! Thanks to Google ADK, building one stopped feeling like magic and now I feel I can build it myself.' },
      { es: '💖 Dividir en subagentes es como armar un buen equipo: cada una hace lo suyo y todo funciona mejor. ¡Me encantó esa idea!', en: '💖 Splitting into sub-agents is like building a great team: each one does her part and everything works better. I loved that idea!' },
      { es: '🌸 Gracias por mostrarnos el camino del prototipo al despliegue: salgo con muchas ganas de crear mi primer agente.', en: '🌸 Thank you for showing us the path from prototype to deployment: I leave eager to create my first agent.' },
    ],
    stack: ["Google ADK", "Gemini", "Python", "Cloud Run"], lang: "python",
    code: `from google.adk.agents import Agent

def get_time(city: str) -> dict:
    """Devuelve la hora de una ciudad."""
    return {"city": city, "time": "10:30"}

root_agent = Agent(
    name="asistente",
    model="gemini-2.0-flash",
    instruction="Responde en español y usa las herramientas.",
    tools=[get_time],
)`,
  },
  {
    id: "s2", color: "#a855f7",
    title: { es: "Más allá del scraping del DOM: herramientas tipadas con WebMCP", en: "Beyond DOM scraping: typed tools with WebMCP" },
    subtitle: { es: "Los sitios web hablan el idioma de los agentes", en: "Websites speak the agents' language" },
    summary: { es: "Demostró por qué automatizar navegadores leyendo el HTML (scraping del DOM) es frágil y cómo WebMCP lo resuelve permitiendo que las webs expongan funciones fuertemente tipadas para agentes. Con tres demos prácticas, mostró cómo el agente usa contratos de datos exactos, reutiliza las validaciones de la interfaz y solicita confirmación humana (human-in-the-loop) antes de ejecutar acciones críticas.", en: "He showed why automating browsers by reading HTML (DOM scraping) is fragile and how WebMCP solves it by letting websites expose strongly typed functions for agents. With three practical demos, he showed how the agent uses exact data contracts, reuses the interface's validations and asks for human confirmation (human-in-the-loop) before running critical actions." },
    speaker: { heading: { es: "Sobre el ponente", en: "About the speaker" }, name: "Sebastián Gómez", role: { es: "Engineering Manager · Google Developer Expert (GDE) en Web Technologies", en: "Engineering Manager · Google Developer Expert (GDE) in Web Technologies" }, bio: { es: "Ingeniero colombiano, referente en desarrollo frontend y arquitectura web, reconocido por liderar equipos técnicos y dominar estándares modernos del navegador. A lo largo de su carrera ha combinado la gestión de ingeniería con la experimentación entre interfaces web e inteligencia artificial. Como divulgador, comparte patrones de diseño para preparar aplicaciones web ante la llegada de agentes autónomos.", en: "Colombian engineer, a reference in frontend development and web architecture, known for leading technical teams and mastering modern browser standards. Throughout his career he has combined engineering management with experimentation between web interfaces and artificial intelligence. As a communicator, he shares design patterns to prepare web applications for the arrival of autonomous agents." } },
    concepts: [
      { title: { es: "Problema del scraping", en: "The scraping problem" }, text: { es: "Cambiar un selector CSS rompe al agente; el rediseño de la web también.", en: "Changing a CSS selector breaks the agent; so does a redesign." } },
      { title: { es: "Herramientas tipadas", en: "Typed tools" }, text: { es: "Cada herramienta declara su entrada con JSON Schema, así el agente sabe qué enviar.", en: "Each tool declares its input with JSON Schema, so the agent knows what to send." } },
      { title: { es: "Reutiliza lo que ya existe", en: "Reuse what already exists" }, text: { es: "El agente reutiliza las validaciones que ya tiene la interfaz, con contratos de datos exactos.", en: "The agent reuses the validations the interface already has, with exact data contracts." } },
      { title: { es: "Humano en el circuito", en: "Human in the loop" }, text: { es: "El usuario sigue viendo la página y puede confirmar acciones sensibles.", en: "The user still sees the page and can confirm sensitive actions." } },
    ],
    takeaways: [
      { es: '🌟 ¡Wow! Entender que una web puede ofrecer acciones y no solo píxeles cambió mi forma de imaginar el futuro del navegador.', en: '🌟 Wow! Understanding that a website can offer actions and not just pixels changed how I imagine the future of the browser.' },
      { es: '💜 El esquema es el contrato entre la web y el agente: menos fallos, menos tokens y mucha más confianza. ¡Qué idea tan bonita!', en: '💜 The schema is the contract between the site and the agent: fewer failures, fewer tokens and much more trust. What a beautiful idea!' },
      { es: '🦋 Agradezco haber conocido WebMCP en sus primeros pasos: es emocionante presenciar un estándar que apenas está naciendo.', en: "🦋 I'm grateful to have met WebMCP in its first steps: it is thrilling to witness a standard that is just being born." },
    ],
    stack: ["WebMCP", "JSON Schema", "TypeScript", "Chrome"], lang: "typescript",
    code: `// Registro de una herramienta (la API puede cambiar; revisa la spec)
navigator.modelContext.registerTool({
  name: "buscar_producto",
  description: "Busca productos por nombre",
  inputSchema: {
    type: "object",
    properties: { query: { type: "string" } },
    required: ["query"],
  },
  async execute({ query }) {
    return { content: [{ type: "text", text: await buscar(query) }] };
  },
});`,
  },
  {
    id: "s3", color: "#f97316",
    title: { es: "Anatomía de un agente fuera de control", en: "Anatomy of a runaway agent" },
    subtitle: { es: "Seguridad, observabilidad y FinOps en Gemini Enterprise", en: "Security, observability and FinOps in Gemini Enterprise" },
    summary: { es: "Analizó la investigación de un sistema multiagente con fallos graves de seguridad y sobrecostos por falta de gobierno. Mostró cómo mitigar estos riesgos en Gemini Enterprise aplicando tres pilares: control estricto de identidad y permisos, observabilidad mediante trazas de razonamiento del modelo, y FinOps para fijar límites de tokens y monitorear el gasto en tiempo real.", en: "He analyzed the investigation of a multi-agent system with serious security failures and cost overruns caused by a lack of governance. He showed how to mitigate these risks in Gemini Enterprise through three pillars: strict control of identity and permissions, observability through the model's reasoning traces, and FinOps to set token limits and monitor spending in real time." },
    speaker: { heading: { es: "Sobre el ponente", en: "About the speaker" }, name: "Carlos Arturo Prieto Rodríguez", role: { es: "Arquitecto Cloud · Google Developer Expert (GDE) en Google Cloud e Inteligencia Artificial", en: "Cloud Architect · Google Developer Expert (GDE) in Google Cloud and Artificial Intelligence" }, bio: { es: "Especialista en infraestructuras empresariales enfocadas en seguridad perimetral, gobierno de datos y despliegue de soluciones de IA a gran escala. Su perfil integra la optimización financiera en la nube (FinOps) con el rigor técnico de la ciberseguridad. Desde su rol como arquitecto y líder comunitario, asesora a empresas para adoptar IA sin comprometer su estabilidad financiera ni operativa.", en: "Specialist in enterprise infrastructure focused on perimeter security, data governance and large-scale AI deployment. His profile combines cloud financial optimization (FinOps) with the technical rigor of cybersecurity. As an architect and community leader, he advises companies on adopting AI without compromising their financial or operational stability." } },
    concepts: [
      { title: { es: "Seguridad", en: "Security" }, text: { es: "Control estricto de identidad y permisos para cada agente.", en: "Strict control of identity and permissions for every agent." } },
      { title: { es: "Observabilidad", en: "Observability" }, text: { es: "Trazas de razonamiento del modelo para entender por qué decidió algo.", en: "Traces of the model's reasoning to understand why it decided something." } },
      { title: { es: "FinOps", en: "FinOps" }, text: { es: "Límites de tokens y monitoreo del gasto en tiempo real.", en: "Token limits and real-time spend monitoring." } },
      { title: { es: "Cortacircuitos", en: "Circuit breakers" }, text: { es: "Límites de pasos, tiempo y gasto que detienen un agente antes de que escale el daño.", en: "Step, time and spend limits that stop an agent before damage escalates." } },
    ],
    takeaways: [
      { es: '🛡️ Nos llevamos con alegría que tratar al agente como a una usuaria con credenciales (acceso mínimo y auditable) es una forma de cuidar a todos.', en: '🛡️ I happily take away that treating the agent like a user with credentials (minimal, auditable access) is a way of caring for everyone.' },
      { es: '📊 Lo que no se mide no se puede limitar: ¡qué lección tan clara y útil para mis próximos proyectos!', en: "📊 What you don't measure you can't limit: such a clear and useful lesson for my next projects!" },
      { es: '🌈 Gracias por enseñarnos que la seguridad, las trazas y el presupuesto no frenan la creatividad: la protegen.', en: "🌈 Thank you for teaching us that security, traces and budgets don't hold creativity back: they protect it." },
    ],
    stack: ["Gemini Enterprise", "IAM", "OpenTelemetry", "Cloud Billing"], lang: "typescript",
    code: `// Cortacircuitos simple para un bucle de agente
const MAX_STEPS = 10, MAX_TOKENS = 50_000;
let steps = 0, tokens = 0;

while (!done) {
  if (++steps > MAX_STEPS || tokens > MAX_TOKENS) {
    throw new Error("Límite del agente superado");
  }
  const r = await agent.step();
  tokens += r.usage.totalTokens;
}`,
  },
  {
    id: "s4", color: "#14b8a6",
    title: { es: "Lo que nos revelan los Agent Skills de Angular", en: "What Angular's Agent Skills reveal" },
    subtitle: { es: "Enseñar convenciones a un asistente de código", en: "Teaching conventions to a coding assistant" },
    summary: { es: "Examinó cómo funcionan los Agent Skills oficiales de Angular para dar contexto técnico actualizado a los asistentes de código. Explicó cómo estos paquetes encapsulan reglas modernas (Signals, componentes standalone, control de flujo nativo) y se cargan dinámicamente según la tarea, evitando código obsoleto y estandarizando la calidad en proyectos empresariales.", en: "He examined how Angular's official Agent Skills work to give up-to-date technical context to coding assistants. He explained how these packages encapsulate modern rules (Signals, standalone components, native control flow) and are loaded dynamically depending on the task, avoiding outdated code and standardizing quality in enterprise projects." },
    speaker: { heading: { es: "Sobre el ponente", en: "About the speaker" }, name: "Alejandro Cuba Ruiz", role: { es: "Principal Frontend Engineer · Google Developer Expert (GDE) en Angular", en: "Principal Frontend Engineer · Google Developer Expert (GDE) in Angular" }, bio: { es: "Ingeniero de software cubano, especialista en desarrollo frontend de gran escala, arquitecturas reactivas y modernización de aplicaciones web complejas. Su enfoque combina estándares sólidos de ingeniería con flujos de trabajo asistidos por inteligencia artificial para elevar la productividad de los equipos. Como miembro activo de la comunidad internacional, contribuye constantemente mediante charlas y mentoría técnica sobre el ecosistema Angular.", en: "Cuban software engineer specialized in large-scale frontend development, reactive architectures and modernization of complex web applications. His approach combines solid engineering standards with AI-assisted workflows to raise team productivity. As an active member of the international community, he constantly contributes through talks and technical mentoring on the Angular ecosystem." } },
    concepts: [
      { title: { es: "Skill = contexto bajo demanda", en: "Skill = on-demand context" }, text: { es: "Los paquetes se cargan dinámicamente según la tarea, evitando código obsoleto.", en: "Packages are loaded dynamically depending on the task, avoiding outdated code." } },
      { title: { es: "Angular moderno", en: "Modern Angular" }, text: { es: "Componentes standalone, signals y control de flujo en plantillas en lugar de patrones antiguos.", en: "Standalone components, signals and template control flow instead of legacy patterns." } },
      { title: { es: "Convenciones versionadas", en: "Versioned conventions" }, text: { es: "Las reglas viven en el repositorio y evolucionan con el framework.", en: "Rules live in the repo and evolve with the framework." } },
      { title: { es: "Lección general", en: "General lesson" }, text: { es: "Un buen agente depende tanto del modelo como de la calidad de las instrucciones que recibe.", en: "A good agent depends as much on the model as on the quality of its instructions." } },
    ],
    takeaways: [
      { es: '📚 Documentar para la IA también mejora la documentación para las personas. ¡Qué descubrimiento tan lindo!', en: '📚 Documenting for AI also improves documentation for people. What a lovely discovery!' },
      { es: '💫 Las reglas cortas y verificables funcionan mejor que las guías larguísimas: me llevo esa claridad para todo lo que escriba.', en: '💫 Short, verifiable rules beat very long guides: I take that clarity with me into everything I write.' },
      { es: '🌷 Gracias a quienes comparten lo que saben: cada skill es una forma de enseñar con cariño.', en: '🌷 Thank you to those who share what they know: every skill is a way of teaching with care.' },
    ],
    stack: ["Angular", "Signals", "SKILL.md", "TypeScript"], lang: "markdown",
    code: `---
name: angular-componentes
description: Reglas para crear componentes Angular modernos
---
- Usa componentes standalone.
- Maneja el estado con signals.
- Usa @if y @for en las plantillas.`,
  },
];
