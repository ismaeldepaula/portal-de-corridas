import Image from "next/image";

export default function Hero() {
  return (
    <section className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_20px_60px_-25px_rgba(7,38,58,0.35)]">
      <div className="grid gap-0 lg:grid-cols-[1.25fr_0.75fr]">
        <div className="relative min-h-[320px] lg:min-h-[520px]">
          <Image
            src="/hero-race.svg"
            alt="Atleta correndo em uma prova de rua"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/40 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 lg:p-10">
            <span className="inline-flex rounded-full bg-orange-500/90 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-white">
              Destaque principal
            </span>
            <h1 className="mt-4 max-w-2xl text-3xl font-black leading-tight text-white sm:text-4xl lg:text-5xl">
              Maratona da Costa reúne os maiores nomes do circuito nacional
            </h1>
            <p className="mt-4 max-w-xl text-sm text-slate-200 sm:text-base">
              Percurso urbano, clima premium e um festival de esporte para atletas e fãs em uma única experiência.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="rounded-full border border-white/20 bg-white/10 px-3 py-2 text-sm font-medium text-white backdrop-blur">
                14 de julho
              </span>
              <span className="rounded-full border border-white/20 bg-white/10 px-3 py-2 text-sm font-medium text-white backdrop-blur">
                42 km • 10 km • 5 km
              </span>
            </div>
          </div>
        </div>

        <aside className="flex flex-col justify-between bg-slate-50 p-6 sm:p-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-500">Resumo rápido</p>
            <h2 className="mt-2 text-2xl font-bold text-slate-900">O que esperar desta semana</h2>
            <ul className="mt-5 space-y-3 text-sm text-slate-600">
              <li className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
                Entrevista exclusiva com a campeã da meia-maratona.
              </li>
              <li className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
                Guia completo de tênis para treinos e provas longas.
              </li>
              <li className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
                Nutrição e hidratação para o dia da corrida.
              </li>
            </ul>
          </div>

          <div className="mt-6 rounded-2xl bg-slate-900 p-5 text-white">
            <p className="text-sm font-semibold text-orange-400">Resultados relâmpago</p>
            <p className="mt-2 text-sm text-slate-300">
              Confira os líderes das últimas provas e veja a evolução do ranking da temporada.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
