export default function Footer() {
  return (
    <footer className="bg-portal-blue text-white mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h4 className="text-white font-bold text-lg">Portal de Corridas</h4>
          <p className="text-sm text-white/90 mt-2">Notícias, calendário e resultados do mundo das corridas.</p>
        </div>

        <div>
          <h5 className="text-sm font-semibold text-white">Menu</h5>
          <ul className="mt-3 space-y-2 text-sm text-white/90">
            <li>Início</li>
            <li>Notícias</li>
            <li>Calendário</li>
            <li>Resultados</li>
          </ul>
        </div>

        <div>
          <h5 className="text-sm font-semibold text-white">Contato</h5>
          <p className="text-sm text-white/90 mt-3">contato@portaldecorridas.com • Redes sociais</p>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-sm text-white/80">© {new Date().getFullYear()} Portal de Corridas</div>
    </footer>
  );
}
