import type { ReactNode } from "react";
import { PopupContainer } from "./adm/desktop/PopupContainer";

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
