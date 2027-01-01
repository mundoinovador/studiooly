import { useState, type ReactNode } from "react";
import CardNotificacao from "./CardNotificacao";

export default function NotificacaoScreen(): ReactNode {
  const [notifyListHistory, setNotifyListHistory] = useState([
    {
      titulo: "Card da notificação",
      descricao:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto, corporis consequatur! Dolor modi adipisci, officiis architecto odio neque, mollitia iure illum nisi inventore illo? Ipsa, delectus ex? Expedita, autem temporibus?",
      selecionado: false,
    },
    {
      titulo: "Card da notificação",
      descricao:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto, corporis consequatur! Dolor modi adipisci, officiis architecto odio neque, mollitia iure illum nisi inventore illo? Ipsa, delectus ex? Expedita, autem temporibus?",
      selecionado: false,
    },
  ]);

  const [notifyList, setNotifyList] = useState([
    {
      titulo: "Card da notificação",
      descricao:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto, corporis consequatur! Dolor modi adipisci, officiis architecto odio neque, mollitia iure illum nisi inventore illo? Ipsa, delectus ex? Expedita, autem temporibus?",
      selecionado: false,
    },
    {
      titulo: "Card da notificação",
      descricao:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto, corporis consequatur! Dolor modi adipisci, officiis architecto odio neque, mollitia iure illum nisi inventore illo? Ipsa, delectus ex? Expedita, autem temporibus?",
      selecionado: false,
    },
  ]);

  function selectNotifyHistory(index: number) {
    setNotifyListHistory((prev) =>
      prev.map((item, i) =>
        i === index
          ? { ...item, selecionado: item.selecionado ? false : true }
          : { ...item },
      ),
    );
  }

  function selectNotify(index: number) {
    setNotifyList((prev) =>
      prev.map((item, i) =>
        i === index
          ? { ...item, selecionado: item.selecionado ? false : true }
          : { ...item, selecionado: false },
      ),
    );
  }

  function checkNotifySelected() {
    return notifyListHistory.filter((item) => item.selecionado === true);
  }

  return (
    <div className="p-8 flex w-full h-screen gap-4">
      <div className="relative w-full border rounded-lg overflow-auto">
        <div className="bg-(--background-page) sticky p-8 top-0 w-full flex flex-col gap-4">
          <h2 className="text-lg text-gray-300!">Criar e editar</h2>
        </div>

        <div className="flex flex-col gap-4 p-8 py-0"></div>
      </div>

      <div className="relative overflow-y-auto w-[120%] border rounded-lg">
        <div className="bg-(--background-page) sticky p-8 top-0 w-full flex flex-col gap-4">
          <h2 className="text-lg text-gray-300!">Histórico</h2>

          <div
            className="notify-opt flex flex-col sm:flex-row max-[900px]:flex-col gap-2.5 sm:gap-4 w-full"
            style={
              checkNotifySelected()[0]
                ? { display: "flex" }
                : { display: "none" }
            }
          >
            <button className="button-horario-dashboard max-[900px]:w-full! p-3! hover:bg-(--bg-button-dark)! border-(--bg-button-dark)! hover:text-white! bg-(--background-page)!">
              Disparar
            </button>

            {checkNotifySelected().length <= 1 ? (
              <button className="button-dia-dashboard-check max-[900px]:w-full! p-3!">
                Editar
              </button>
            ) : (
              <></>
            )}

            <button className="button-horario-dashboard max-[900px]:w-full! hover:font-semibold! p-3! hover:bg-[#f22416]! hover:border-[#f22416]! hover:text-white! bg-(--background-page)!">
              Excluir
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-4 p-8 py-0">
          {notifyListHistory.map((item, index) => (
            <div key={index} onClick={() => selectNotifyHistory(index)}>
              <CardNotificacao
                titulo={item.titulo}
                descricao={item.descricao}
                itemSelecionado={item.selecionado}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="relative w-full border rounded-lg overflow-auto">
        <div className="bg-(--background-page) sticky p-8 top-0 w-full flex flex-col gap-4">
          <h2 className="text-lg text-gray-300!">Recebidas</h2>
        </div>

        <div className="flex flex-col gap-4 p-8 py-0">
          {notifyList.map((item, index) => (
            <div key={index} onClick={() => selectNotify(index)}>
              <CardNotificacao
                titulo={item.titulo}
                descricao={item.descricao}
                itemSelecionado={item.selecionado}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
