export default function UpcomingRaces() {
  const races = [
    { id: 1, name: "Corrida da Cidade - 10km", date: "12/07/2026" },
    { id: 2, name: "Meia Maratona Rural", date: "20/07/2026" },
    { id: 3, name: "Night Run 5K", date: "28/07/2026" },
  ];

  return (
    <div className="space-y-4">
      {races.map((r) => (
        <div key={r.id} className="p-4 bg-white rounded shadow-sm flex items-center justify-between">
          <div>
            <div className="font-semibold text-slate-900">{r.name}</div>
            <div className="text-sm text-slate-600">{r.date} • Inscrições abertas</div>
          </div>
          <div>
            <button className="px-3 py-1 rounded-md bg-portal-blue text-white">Detalhes</button>
          </div>
        </div>
      ))}
    </div>
  );
}
