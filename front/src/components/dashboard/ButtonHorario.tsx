import type { ReactNode } from "react";
import { PopupContainer } from "../utils/PopupContainer";

function ButtonHorario({
  nome,
  caminho,
}: {
  nome: String;
  caminho: String;
}): ReactNode {
  return (
    <PopupContainer>
      <button className="button-horario-dashboard mb-4 md:mb-2">{nome}</button>
    </PopupContainer>
  );
}

export default ButtonHorario;
