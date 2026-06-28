const news = [
  {
    title: "Nova rota melhora a segurança de corredores",
    category: "Cidades",
    excerpt: "A avenida central ganha mais iluminação, sinalização e postos de hidratação para as provas de fim de semana.",
  },
  {
    title: "Atleta brasileiro sobe ao pódio em prova internacional",
    category: "Atletas",
    excerpt: "A performance da equipe nacional chamou atenção do circuito e elevou a expectativa para a próxima etapa.",
  },
  {
    title: "Treino de resistência: como evoluir sem se desgastar",
    category: "Treino",
    excerpt: "Confira um plano prático para aumentar a resistência com foco em recuperação e evolução contínua.",
  },
  {
    title: "O que comer antes de uma prova longa",
    category: "Nutrição",
    excerpt: "Alimentos e estratégias para garantir energia, performance e menos desgaste no dia da corrida.",
  },
];

export default function NewsGrid() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {news.map((item, index) => (
        <article key={index} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-orange-500">{item.category}</p>
          <h4 className="mt-3 text-lg font-semibold leading-snug text-slate-900">{item.title}</h4>
          <p className="mt-3 text-sm leading-6 text-slate-600">{item.excerpt}</p>
          <span className="mt-5 inline-flex text-sm font-semibold text-slate-700">Leia mais →</span>
        </article>
      ))}
    </div>
  );
}
