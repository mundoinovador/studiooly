import { type ReactNode } from "react";
import ContainerDia from "./ContainerDia";
import ContainerHorario from "./ContainerHorario";

function Dashboard({ daySelect }: { daySelect?: string }): ReactNode {
  return (
    <div className="flex flex-col lg:flex-row shadow-md lg:shadow-md lg:border lg:border-[0.2px] lg:border-[#1e1e1e] lg:shadow-[#7c4805] lg:rounded-2xl lg:p-10 lg:py-16 lg:mb-20">
      <div className="flex flex-col lg:w-[35vw] lg:max-w-100!">
        <h2 className="font-bold text-lg lg:text-2xl mb-4 z-[10] border-b border-b-8 lg:border-b-1 border-b-[var(--bg-button-dark)] px-10 pb-6">
          Escolher Dia
        </h2>

        <p className="text-[var(--text-desc)]! mb-6 text-sm px-10 max-w-140">
          Você deve clicar em um dia da semana para ver os horários disponiveis
          para novos agendamentos abaixo.
        </p>
        <span className="w-full h-[0.6px] lg:h-2 bg-[var(--border-input-light)] mb-2"></span>
        <span className="w-full h-[0.6px] lg:h-2 bg-[var(--bg-button-dark)] mb-4"></span>

        <span className="w-full h-[2.5px] lg:h-[0.6px] bg-[var(--border-input-light)]"></span>

        <ContainerDia daySelect={daySelect} />
      </div>

      <div className="flex flex-col lg:w-[50vw] lg:border-l lg:border-l-[var(--border-color-power)]">
        <h2 className="font-bold text-lg lg:text-2xl mb-4 z-[10] border-b border-b-8 border-b-[var(--bg-button-dark)] px-10 pb-6">
          Horarios disponiveis <br />
          <span className="font-normal text-[1rem]">
            {daySelect
              ? "para: # " + daySelect[0].toUpperCase() + daySelect.slice(1)
              : ""}
          </span>
        </h2>

        <span className="w-full h-[0.6px] bg-[var(--border-input-light)] mb-2"></span>
        <span className="w-full h-[0.6px] bg-[var(--bg-button-dark)] md:mb-4"></span>

        {daySelect ? (
          <ContainerHorario />
        ) : (
          <div className="flex justify-center items-center w-full h-[25vh] lg:h-full">
            <h2 className="font-bold text-gray-400! text-2xl cursor-default opacity-[0.3]">
              Selecione um dia
            </h2>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
