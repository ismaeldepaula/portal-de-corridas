export default function Footer() {
  return (
    <footer className="mt-12 border-t border-slate-200 bg-slate-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-[1.2fr_0.8fr_1fr] lg:px-8">
        <div>
          <h4 className="text-xl font-bold">Portal de Corridas</h4>
          <p className="mt-3 max-w-md text-sm leading-7 text-slate-300">
            O seu destino para notícias, calendário, resultados e conteúdo especial sobre corridas e performance.
          </p>
        </div>

        <div>
          <h5 className="text-sm font-semibold uppercase tracking-[0.24em] text-orange-400">Menu</h5>
          <ul className="mt-4 space-y-2 text-sm text-slate-300">
            <li>Notícias</li>
            <li>Calendário</li>
            <li>Resultados</li>
            <li>Vídeos</li>
          </ul>
        </div>

        <div>
          <h5 className="text-sm font-semibold uppercase tracking-[0.24em] text-orange-400">Redes sociais</h5>
          <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-300">
            <span className="rounded-full border border-white/10 px-3 py-2">Instagram</span>
            <span className="rounded-full border border-white/10 px-3 py-2">YouTube</span>
            <span className="rounded-full border border-white/10 px-3 py-2">TikTok</span>
          </div>
          <p className="mt-4 text-sm text-slate-400">contato@portaldecorridas.com</p>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-sm text-slate-400">
        © {new Date().getFullYear()} Portal de Corridas. Todos os direitos reservados.
      </div>
    </footer>
  );
}
