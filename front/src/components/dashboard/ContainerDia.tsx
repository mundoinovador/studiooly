import ButtonDia from "./ButtonDia";
import type { ReactNode } from "react";

function ContainerDia({ daySelect }: { daySelect?: string }): ReactNode {
  return (
    <div className="w-full p-5 py-10 md:p-10 pb-6 flex flex-wrap max-w-180 gap-2 lg:flex-nowrap lg:flex-col lg:items-end lg:px-12">
      <ButtonDia
        checkDay={daySelect}
        nome={"Segunda-feira"}
        caminho={"/dashboard/segunda-feira"}
      />
      <ButtonDia
        checkDay={daySelect}
        nome={"Terça-feira"}
        caminho={"/dashboard/terca-feira"}
      />
      <ButtonDia
        checkDay={daySelect}
        nome={"Quarta-feira"}
        caminho={"/dashboard/quarta-feira"}
      />
      <ButtonDia
        checkDay={daySelect}
        nome={"Quinta-feira"}
        caminho={"/dashboard/quinta-feira"}
      />
      <ButtonDia
        checkDay={daySelect}
        nome={"Sexta-feira"}
        caminho={"/dashboard/sexta-feira"}
      />
      <ButtonDia
        checkDay={daySelect}
        nome={"Sábado"}
        caminho={"/dashboard/sabado"}
      />
    </div>
  );
}

export default ContainerDia;
