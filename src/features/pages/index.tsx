import PersonagemCard from "../components/Cards/index";
import { usePersonagem } from "../hooks/index";

export default function PersonagemPage() {
  const { data } = usePersonagem();

  return (
    <div className="min-h-screen bg-slate-100 text-xs">
      <header className="bg-slate-900 text-white px-6 py-3 flex justify-between">
        <b className="text-amber-400"><span className="text-white">Hangar</span> </b>
        <span>Indice de personagens</span>
      </header>

      <main className="max-w-6xl mx-auto p-6 space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-xl font-bold">Catalogo</h1>
            <p className="text-slate-500">.</p>
          </div>
          <span className="bg-amber-100 text-amber-800 font-semibold px-3 py-1 rounded-full">
            151 personagens
          </span>
        </div>

        <div className="grid grid-cols-5 gap-3">
          {data?.results.map((p, i) => <PersonagemCard key={p.name} numero={i + 1} nome={p.name} />)}
        </div>
      </main>
    </div>
  );
}