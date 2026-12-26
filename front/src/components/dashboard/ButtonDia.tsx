import type { ReactNode } from "react";

function ButtonDia({
  nome,
  caminho,
  checkDay,
}: {
  nome: string;
  caminho: string;
  checkDay?: string;
}): ReactNode {
  return (
    <a
      href={String(caminho)}
      className={
        checkDay &&
        (checkDay === nome.toLocaleLowerCase() ||
          (nome.toLowerCase() == "terça-feira" && checkDay === "terca-feira") ||
          (nome.toLowerCase() == "sábado" && checkDay == "sabado"))
          ? "button-dia-dashboard-check mb-4"
          : "button-dia-dashboard mb-4"
      }
    >
      {nome}
    </a>
  );
}

export default ButtonDia;
