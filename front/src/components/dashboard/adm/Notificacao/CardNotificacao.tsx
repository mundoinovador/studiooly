import type { ReactNode } from "react";

export default function CardNotificacao({
  titulo,
  descricao,
  itemSelecionado,
}: {
  titulo: string;
  descricao: string;
  itemSelecionado: boolean;
}): ReactNode {
  return (
    <div
      className="flex flex-col gap-2 p-6 border rounded-lg cursor-pointer transition-colors duration-300 hover:bg-orange-950"
      style={
        itemSelecionado
          ? { background: "#441306", border: "1px solid #f22416" }
          : {}
      }
    >
      <h2>{titulo}</h2>
      <p className="text-gray-400!">{descricao}</p>
    </div>
  );
}
