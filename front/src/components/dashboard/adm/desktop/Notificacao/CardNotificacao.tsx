import type { ReactNode } from "react";

export default function CardNotificacao({
  titulo,
  descricao,
  itemSelecionado,
  hoverSelect,
}: {
  titulo: string;
  descricao: string;
  itemSelecionado: boolean;
  hoverSelect?: boolean;
}): ReactNode {
  return (
    <div
      className={`flex flex-col gap-2 p-4 border rounded-lg cursor-pointer duration-300 ${!hoverSelect?.valueOf ? "transition-colors hover:bg-orange-950" : "transition-transform hover:scale-[1.05]"}`}
      style={
        itemSelecionado
          ? { background: "#441306", border: "1px solid #f22416" }
          : {}
      }
    >
      <h2 className="text-sm">{titulo}</h2>
      <p className="text-sm text-gray-400!">{descricao}</p>
    </div>
  );
}
