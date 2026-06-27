import Image from "next/image";

const vids = [1, 2, 3];

export default function Videos() {
  return (
    <div className="space-y-4">
      {vids.map((v) => (
        <div key={v} className="bg-white rounded shadow-sm overflow-hidden">
          <div className="relative h-40">
            <Image src="/window.svg" alt={`Vídeo ${v}`} fill className="object-cover" />
          </div>
          <div className="p-3">
            <div className="font-medium">Highlights da prova {v}</div>
            <div className="text-sm text-slate-600 mt-1">Trechos da corrida e entrevistas com os vencedores.</div>
          </div>
        </div>
      ))}
    </div>
  );
}
