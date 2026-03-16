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
    <div className="min-h-screen text-stone-800">
      <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-5 py-8 sm:px-8 lg:px-10">
        <section className="grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div className="space-y-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-orange-800">
              Max ⚡
            </span>

            <div className="space-y-5">
              <h1 className="max-w-2xl text-5xl font-black tracking-tight text-stone-900 sm:text-6xl lg:text-[4rem] lg:leading-[1.1]">
                Un agente AI personal para construir, automatizar y operar sistemas.
              </h1>
              <p className="max-w-xl text-lg leading-8 text-stone-600">
                Max no está pensado como un chatbot genérico. Es un socio técnico orientado a
                automatización, backend, research y workflows con IA conectados a herramientas reales.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="mailto:asalinasdev1@gmail.com"
                className="rounded-full bg-[#E8834A] px-6 py-3.5 font-semibold text-white shadow-warm-lg transition hover:bg-[#d97641] hover:shadow-warm"
              >
                Hablar con Angel
              </a>
              <a
                href="https://github.com/asalinasdev1-cmd/max-landing"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border-2 border-stone-300 bg-white px-6 py-3.5 font-semibold text-stone-700 shadow-warm transition hover:border-stone-400 hover:bg-stone-50"
              >
                Ver repo
              </a>
            </div>

            <div className="grid gap-3 pt-2 sm:grid-cols-3">
              <div className="rounded-2xl border border-orange-100 bg-white p-5 shadow-warm">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange-600">Orientado a</p>
                <strong className="mt-2 block text-lg text-stone-900">Builders</strong>
              </div>
              <div className="rounded-2xl border border-orange-100 bg-white p-5 shadow-warm">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange-600">Foco</p>
                <strong className="mt-2 block text-lg text-stone-900">Automatización + IA</strong>
              </div>
              <div className="rounded-2xl border border-orange-100 bg-white p-5 shadow-warm">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange-600">Rol</p>
                <strong className="mt-2 block text-lg text-stone-900">Socio técnico</strong>
              </div>
            </div>
          </div>

          <div className="relative lg:order-last">
            <div className="absolute -inset-4 rounded-[3rem] bg-gradient-to-br from-orange-200/40 via-orange-100/20 to-transparent blur-2xl" />
            <div className="relative overflow-hidden rounded-[2.5rem] border-2 border-orange-100 bg-gradient-to-br from-orange-50 to-white p-6 shadow-warm-lg">
              <div className="flex h-72 w-full items-center justify-center rounded-[2rem] bg-gradient-to-br from-[#E8834A]/80 to-[#d97641] text-9xl shadow-warm-lg">
                🐕
              </div>
              <div className="mt-5 rounded-2xl border border-orange-100 bg-white/80 p-5 shadow-warm backdrop-blur-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange-700">Qué es Max</p>
                <p className="mt-3 text-sm leading-7 text-stone-700">
                  Una interfaz entre conversación, herramientas, memoria, archivos y automatización.
                  Sirve para investigar, ejecutar y sostener contexto dentro de un sistema vivo.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-28 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div className="space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-orange-600">Qué es</p>
            <h2 className="text-4xl font-bold text-stone-900 sm:text-[2.75rem] sm:leading-tight">
              Más sistema operativo personal que chatbot.
            </h2>
          </div>

          <div className="space-y-6 text-lg leading-8 text-stone-600">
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

        <section className="mt-28">
          <div className="mb-10 space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-orange-600">Capacidades</p>
            <h2 className="text-4xl font-bold text-stone-900 sm:text-[2.75rem]">Qué puede hacer.</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {capabilities.map((capability) => (
              <article
                key={capability.title}
                className="rounded-[2rem] border-2 border-orange-100 bg-white p-8 shadow-warm transition hover:shadow-warm-lg"
              >
                <h3 className="text-2xl font-bold text-stone-900">{capability.title}</h3>
                <p className="mt-4 text-base leading-7 text-stone-600">{capability.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-28 grid gap-8 lg:grid-cols-2">
          <div className="rounded-[2rem] border-2 border-orange-100 bg-gradient-to-br from-white to-orange-50/30 p-8 shadow-warm">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-orange-600">Casos de uso</p>
            <h2 className="mt-3 text-3xl font-bold text-stone-900">Donde sí tiene sentido.</h2>
            <ul className="mt-8 grid gap-3.5 text-stone-700">
              {useCases.map((item) => (
                <li key={item} className="rounded-xl border border-orange-100 bg-white px-5 py-3.5 text-base leading-7 shadow-warm">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[2rem] border-2 border-orange-100 bg-gradient-to-br from-white to-orange-50/30 p-8 shadow-warm">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-orange-600">Principios</p>
            <h2 className="mt-3 text-3xl font-bold text-stone-900">Cómo está pensado.</h2>
            <div className="mt-8 flex flex-wrap gap-3">
              {principles.map((item) => (
                <span
                  key={item}
                  className="rounded-full border-2 border-orange-200 bg-white px-5 py-2.5 text-sm font-semibold text-stone-800 shadow-warm"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-28 rounded-[2.5rem] border-2 border-[#E8834A] bg-gradient-to-br from-[#E8834A]/10 via-orange-50 to-white p-10 shadow-warm-lg sm:p-12">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-orange-700">Resumen</p>
          <h2 className="mt-4 max-w-3xl text-4xl font-bold text-stone-900 sm:text-[2.75rem] sm:leading-tight">
            Max vale la pena cuando la conversación se conecta con sistema, memoria y acción.
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-stone-700">
            Si solo quieres un bot que responda bonito, hay muchas opciones. Si quieres un agente que te
            ayude a investigar, automatizar, operar y construir sobre tu stack, ahí es donde Max empieza a tener sentido.
          </p>
        </section>
      </main>
    </div>
  )
}

export default App
