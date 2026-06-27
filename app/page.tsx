import Hero from "../components/Hero";
import NewsGrid from "../components/NewsGrid";
import UpcomingRaces from "../components/UpcomingRaces";
import Videos from "../components/Videos";

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Hero />

      <section className="mt-8">
        <h2 className="text-2xl font-bold text-slate-900">Últimas Notícias</h2>
        <NewsGrid />
      </section>

      <section className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <h3 className="text-xl font-semibold mb-4">Próximas Corridas</h3>
          <UpcomingRaces />
        </div>
        <div>
          <h3 className="text-xl font-semibold mb-4">Vídeos</h3>
          <Videos />
        </div>
      </section>
    </div>
  );
}
