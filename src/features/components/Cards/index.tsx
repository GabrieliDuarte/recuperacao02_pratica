interface Props {
  nome: string;
  numero: number;
  altura: string;
  genero: string;
}

export default function PersonagemCard({ nome, numero, altura, genero }: Props) {
  // Formata a altura de "172" para "1,72 m"
  const alturaFormatada =
    altura === "unknown"
      ? "Não informada"
      : `${(Number(altura) / 100).toFixed(2).replace(".", ",")} m`;

  return (
    <div className="bg-slate-900 border border-slate-700 rounded-lg p-4 text-white flex flex-col justify-between gap-3">
      <div className="flex justify-between items-center text-[10px] text-emerald-400">
        <span>N° {String(numero).padStart(2, "0")}</span>
        <span className="bg-slate-800 px-2 py-0.5 rounded text-slate-300">
          {genero}
        </span>
      </div>

      <p className="text-sm font-bold">{nome}</p>

      <div className="flex justify-between items-center border-t border-slate-800 pt-2 text-xs">
        <span className="text-slate-400 text-[10px]">ALTURA</span>
        <span className="font-bold">{alturaFormatada}</span>
      </div>
    </div>
  );
}
