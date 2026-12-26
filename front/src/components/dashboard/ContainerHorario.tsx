import ButtonHorario from "./ButtonHorario";
import type { ReactNode } from "react";

function ContainerHorario(): ReactNode {
  return (
    <div className="p-5 py-10 md:p-10 flex flex-wrap max-w-180 lg:max-w-none lg:justify-start lg:gap-6 gap-2">
      <ButtonHorario nome={"18:00"} caminho={"#"} />
      <ButtonHorario nome={"18:00"} caminho={"#"} />
      <ButtonHorario nome={"18:00"} caminho={"#"} />
      <ButtonHorario nome={"18:00"} caminho={"#"} />
      <ButtonHorario nome={"18:00"} caminho={"#"} />
      <ButtonHorario nome={"18:00"} caminho={"#"} />
      <ButtonHorario nome={"18:00"} caminho={"#"} />
    </div>
  );
}

export default ContainerHorario;
