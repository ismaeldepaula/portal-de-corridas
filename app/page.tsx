import Hero from "../components/Hero";
import NewsGrid from "../components/NewsGrid";
import UpcomingRaces from "../components/UpcomingRaces";
import Videos from "../components/Videos";

const results = [
  { position: "1º", athlete: "Lívia Mendes", time: "1:12:48", event: "Meia Maratona do Porto" },
  { position: "2º", athlete: "Mateus Rocha", time: "1:13:05", event: "Corrida da Praia" },
  { position: "3º", athlete: "Nina Souza", time: "1:14:11", event: "Desafio da Serra" },
];

export default function Home() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <Hero />

      <section className="mt-8">
        <div className="mb-5 flex items-end justify-between gap-3">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.28em] text-orange-500">Editorias</p>
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">Últimas Notícias</h2>
          </div>
          <a href="#" className="text-sm font-semibold text-slate-700 transition hover:text-orange-500">
            Ver tudo
          </a>
        </div>
        <NewsGrid />
      </section>

      <section className="mt-10 grid gap-8 lg:grid-cols-[1.4fr_0.8fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-end justify-between">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.28em] text-orange-500">Agenda</p>
              <h3 className="text-2xl font-bold text-slate-900">Próximas Corridas</h3>
            </div>
            <a href="#" className="text-sm font-semibold text-slate-700 transition hover:text-orange-500">
              Calendário completo
            </a>
          </div>
          <UpcomingRaces />
        </div>

        <div className="rounded-3xl border border-slate-200 bg-slate-950 p-6 text-white shadow-sm">
          <div className="mb-5">
            <p className="text-sm font-medium uppercase tracking-[0.28em] text-orange-400">Vídeos</p>
            <h3 className="text-2xl font-bold">Highlights da semana</h3>
          </div>
          <Videos />
        </div>
      </section>

      <section className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-end justify-between gap-3">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.28em] text-orange-500">Resultados</p>
            <h3 className="text-2xl font-bold text-slate-900">Últimos resultados</h3>
          </div>
          <a href="#" className="text-sm font-semibold text-slate-700 transition hover:text-orange-500">
            Acompanhar tudo
          </a>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          {results.map((item) => (
            <article key={item.position} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm font-semibold text-orange-500">{item.position}</p>
              <h4 className="mt-2 text-lg font-semibold text-slate-900">{item.athlete}</h4>
              <p className="mt-1 text-sm text-slate-600">{item.event}</p>
              <p className="mt-4 text-2xl font-bold text-slate-900">{item.time}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
