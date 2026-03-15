const capabilities = [
  {
    title: 'Automatización útil',
    description:
      'Conecta mensajería, archivos, tools, cron y lógica para convertir trabajo repetitivo en flujos sostenibles.',
  },
  {
    title: 'Research con trazabilidad',
    description:
      'Busca, lee, contrasta fuentes y resume con criterio. No solo repite resultados bonitos.',
  },
  {
    title: 'Backend, tooling y agentes',
    description:
      'Se mueve bien entre APIs, repositorios, dashboards, agentes y sistemas que mezclan producto, infraestructura e IA.',
  },
  {
    title: 'Memoria y contexto',
    description:
      'Trabaja con archivos, notas y contexto persistente para no reiniciar la conversación cada vez.',
  },
]

const useCases = [
  'Briefings automáticos de IA, tooling y OpenClaw',
  'Asistente personal por Telegram o Discord',
  'Research técnico y comparativas con fuentes',
  'Automatización por cron, heartbeats y recordatorios',
  'Operación de repositorios, PRs y trabajo de código',
  'Dashboards privados y tooling interno',
]

const principles = [
  'Privado por defecto',
  'Conversación como interfaz, no como límite',
  'Modelo barato por defecto; modelo fuerte cuando haga falta',
  'Memoria local y contexto persistente',
  'Automatización práctica antes que demos vacías',
]

function App() {
  return (
    <div className="min-h-screen text-slate-100">
      <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-5 py-8 sm:px-8 lg:px-10">
        <section className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <div className="space-y-6">
            <span className="inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-slate-300">
              Max ⚡
            </span>

            <div className="space-y-4">
              <h1 className="max-w-4xl text-5xl font-black tracking-tight text-white sm:text-6xl lg:text-7xl">
                Un agente AI personal para construir, automatizar y operar sistemas.
              </h1>
              <p className="max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                Max no está pensado como un chatbot genérico. Es un socio técnico orientado a
                automatización, backend, research y workflows con IA conectados a herramientas reales.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="mailto:asalinasdev1@gmail.com"
                className="rounded-full bg-orange-500 px-5 py-3 font-semibold text-white shadow-lg shadow-orange-500/20 transition hover:bg-orange-400"
              >
                Hablar con Angel
              </a>
              <a
                href="https://github.com/asalinasdev1-cmd/max-landing"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/15 bg-white/5 px-5 py-3 font-semibold text-slate-100 transition hover:border-white/30 hover:bg-white/10"
              >
                Ver repo
              </a>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
                <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Orientado a</p>
                <strong className="mt-2 block text-lg">Builders</strong>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
                <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Foco</p>
                <strong className="mt-2 block text-lg">Automatización + IA</strong>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
                <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Rol</p>
                <strong className="mt-2 block text-lg">Socio técnico</strong>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 rounded-[2rem] bg-orange-500/15 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/70 p-4 shadow-2xl backdrop-blur-xl">
              <div className="flex h-64 w-full items-center justify-center rounded-[1.5rem] bg-gradient-to-br from-orange-500/20 to-slate-900/80 text-8xl">
                ⚡
              </div>
              <div className="mt-4 rounded-2xl border border-white/10 bg-black/20 p-4">
                <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Qué es Max</p>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  Una interfaz entre conversación, herramientas, memoria, archivos y automatización.
                  Sirve para investigar, ejecutar y sostener contexto dentro de un sistema vivo.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-24 grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">Qué es</p>
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Más sistema operativo personal que chatbot.
            </h2>
          </div>

          <div className="space-y-5 text-base leading-8 text-slate-300">
            <p>
              Max funciona mejor cuando se conecta a un entorno real: archivos, repositorios,
              herramientas locales, automatizaciones, dashboards y servicios. La conversación es solo
              la capa visible; el valor está en lo que puede sostener detrás.
            </p>
            <p>
              La idea no es responder por responder, sino ayudarte a mover trabajo real: investigar,
              automatizar, revisar, construir y mantener continuidad en tu propio stack.
            </p>
          </div>
        </section>

        <section className="mt-24">
          <div className="mb-8 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">Capacidades</p>
            <h2 className="text-3xl font-bold text-white sm:text-4xl">Qué puede hacer.</h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {capabilities.map((capability) => (
              <article
                key={capability.title}
                className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
              >
                <h3 className="text-xl font-semibold text-white">{capability.title}</h3>
                <p className="mt-3 leading-7 text-slate-300">{capability.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-24 grid gap-8 lg:grid-cols-2">
          <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">Casos de uso</p>
            <h2 className="mt-3 text-2xl font-bold text-white">Donde sí tiene sentido.</h2>
            <ul className="mt-6 grid gap-4 text-slate-300">
              {useCases.map((item) => (
                <li key={item} className="rounded-2xl border border-white/8 bg-black/15 px-4 py-3 leading-7">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">Principios</p>
            <h2 className="mt-3 text-2xl font-bold text-white">Cómo está pensado.</h2>
            <div className="mt-6 flex flex-wrap gap-3">
              {principles.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-slate-900/80 px-4 py-2 text-sm font-medium text-slate-200"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-24 rounded-[2rem] border border-orange-400/20 bg-gradient-to-br from-orange-500/12 via-white/5 to-transparent p-8 backdrop-blur-xl sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-orange-200">Resumen</p>
          <h2 className="mt-3 max-w-3xl text-3xl font-bold text-white sm:text-4xl">
            Max vale la pena cuando la conversación se conecta con sistema, memoria y acción.
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-8 text-slate-300">
            Si solo quieres un bot que responda bonito, hay muchas opciones. Si quieres un agente que te
            ayude a investigar, automatizar, operar y construir sobre tu stack, ahí es donde Max empieza a tener sentido.
          </p>
        </section>
      </main>
    </div>
  )
}

export default App
