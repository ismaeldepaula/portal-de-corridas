export default function UpcomingRaces() {
  const races = [
    { id: 1, name: "Corrida da Cidade", date: "12/07/2026", city: "São Paulo", distance: "10 km" },
    { id: 2, name: "Meia Maratona Rural", date: "20/07/2026", city: "Petrópolis", distance: "21 km" },
    { id: 3, name: "Night Run 5K", date: "28/07/2026", city: "Salvador", distance: "5 km" },
  ];

  return (
    <div className="space-y-3">
      {races.map((race) => (
        <div key={race.id} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-500">{race.city}</p>
            <h4 className="mt-1 text-lg font-semibold text-slate-900">{race.name}</h4>
            <p className="mt-1 text-sm text-slate-600">{race.distance} • Inscrições abertas</p>
          </div>
          <div className="text-right">
            <p className="text-sm font-semibold text-slate-500">Data</p>
            <p className="text-lg font-bold text-slate-900">{race.date}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
