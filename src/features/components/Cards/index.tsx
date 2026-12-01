interface Props {
    numero: number;
    nome: string;
    altura: string;
    genero: string;
  }
  
  export default function PersonagemCard({ numero, nome, altura, genero }: Props) {
    return (
      <div className="rounded border border-slate-800 bg-slate-900 p-4">
        <p className="text-xs text-slate-400">#{numero}</p>
        <h2 className="font-semibold">{nome}</h2>
        <p className="text-sm text-slate-300">Altura: {altura}</p>
        <p className="text-sm text-slate-300">Gênero: {genero}</p>
      </div>
    );
  }