interface Props {
    nome: string;
    numero: number;
  }
  
  export default function PersonagemCard({ nome, numero }: Props) {
    return (
      <div className="group flex items-center gap-3 bg-white border border-slate-200 rounded-xl p-2.5 hover:border-amber-400 cursor-pointer">
        <div className="flex flex-col items-center justify-center w-10 h-10 rounded-lg bg-slate-100 group-hover:bg-amber-100">
          <span className="text-[9px] text-slate-400 group-hover:text-amber-600">N°</span>
          <span className="text-xs font-bold text-slate-700 group-hover:text-amber-800">
            {String(numero).padStart(3, "0")}
          </span>
        </div>
        <p className="text-sm font-bold text-slate-800 capitalize">{nome}</p>
      </div>
    );
  }