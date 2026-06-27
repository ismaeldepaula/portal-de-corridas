import Image from "next/image";

export default function Hero() {
  return (
    <section className="mt-8 bg-white rounded-lg shadow-sm p-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <div className="lg:col-span-2">
          <div className="relative">
            <Image
              src="/globe.svg"
              alt="Destaque"
              width={1200}
              height={600}
              className="hero-image"
              priority
            />
            <div className="absolute left-6 bottom-6 bg-white/90 px-4 py-2 rounded">
              <span className="text-sm text-orange-600 font-medium">Destaque</span>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Grande prova agita a cidade neste fim de semana</h1>
              <p className="text-sm text-slate-600 mt-2">Confira tudo sobre percurso, inscritos e dicas para atletas e público.</p>
            </div>
          </div>
        </div>

        <aside className="space-y-4">
          <div className="p-4 bg-slate-50 rounded">
            <h4 className="text-sm font-semibold">Destaques Rápidos</h4>
            <ul className="mt-2 text-sm text-slate-600 space-y-2">
              <li>Entrevista com o campeão da meia-maratona</li>
              <li>Como escolher o tênis ideal para suas corridas</li>
              <li>Nutrição: o que comer antes da prova</li>
            </ul>
          </div>

          <div className="p-4 bg-slate-50 rounded">
            <h4 className="text-sm font-semibold">Resultados Relâmpago</h4>
            <p className="text-sm text-slate-600 mt-2">Veja os últimos resultados das principais corridas.</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
