import Image from "next/image";

const dummy = Array.from({ length: 6 }).map((_, i) => ({
  id: i + 1,
  title: `Notícia ${i + 1} — Resultado e análise da prova`,
  excerpt: "Resumo rápido da notícia com as informações mais importantes.",
}));

export default function NewsGrid() {
  return (
    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {dummy.map((item) => (
        <article key={item.id} className="bg-white rounded-lg shadow hover:shadow-md overflow-hidden">
          <div className="h-40 relative">
            <Image src="/next.svg" alt={item.title} fill className="object-cover" />
          </div>
          <div className="p-4">
            <h4 className="font-semibold text-slate-900">{item.title}</h4>
            <p className="text-sm text-slate-600 mt-2">{item.excerpt}</p>
            <div className="mt-3 text-sm accent-orange font-medium">Leia mais →</div>
          </div>
        </article>
      ))}
    </div>
  );
}
