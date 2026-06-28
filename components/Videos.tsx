const videos = [
  { title: "Highlights da prova principal", duration: "08:24" },
  { title: "Entrevista com os vencedores", duration: "12:10" },
];

export default function Videos() {
  return (
    <div className="space-y-3">
      {videos.map((video, index) => (
        <div key={index} className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h4 className="font-semibold text-white">{video.title}</h4>
              <p className="mt-1 text-sm text-slate-300">Especial do Portal de Corridas</p>
            </div>
            <span className="rounded-full bg-orange-500/90 px-3 py-1 text-sm font-semibold text-white">
              {video.duration}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
