import PersonagemCard from "../components/Cards";
import { usePersonagem } from "../hooks";

export default function PersonagemPage() {
  const { data, isLoading, isError } = usePersonagem();

  if (isLoading) return <p className="p-6 text-white">Carregando...</p>;
  if (isError) return <p className="p-6 text-red-400">Erro ao carregar personagens.</p>;

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="bg-slate-900 px-6 py-3 flex justify-between border-b border-slate-800">
        <b>HANGAR 42</b>
        <span className="text-slate-400">CATÁLOGO · CONSULTA DE ESCALA</span>
      </header>

      <main className="max-w-6xl mx-auto p-6 space-y-6">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-2xl font-bold">Índice de personagens</h1>
            <p className="text-slate-400 text-xs">
              Altura e gênero para indicar a figura na escala certa.
            </p>
          </div>
          <span className="text-emerald-400 text-xs">{data?.length} personagens</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {data?.map((personagem, index) => (
            <PersonagemCard
              key={personagem.url}
              numero={index + 1}
              nome={personagem.name}
              altura={personagem.height}
              genero={personagem.gender}
            />
          ))}
        </div>
      </main>
    </div>
  );
}
