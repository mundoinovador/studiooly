import { useState, type ReactNode } from "react";
import CardNotificacao from "./CardNotificacao";
import { Input } from "@/components/ui/input";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";

export default function NotificacaoScreen(): ReactNode {
  const [notifyListHistory, setNotifyListHistory] = useState([
    {
      titulo: "Card da notificação",
      descricao:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto, corporis consequatur! Dolor modi adipisci, officiis architecto odio neque, mollitia iure illum nisi inventore illo? Ipsa, delectus ex? Expedita, autem temporibus?",
      selecionado: false,
      perfilDisparo: "Todos",
    },
    {
      titulo: "Card da notificação",
      descricao:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto, corporis consequatur! Dolor modi adipisci, officiis architecto odio neque, mollitia iure illum nisi inventore illo? Ipsa, delectus ex? Expedita, autem temporibus?",
      selecionado: false,
      perfilDisparo: "Todos",
    },
  ]);
  const [notifyList, setNotifyList] = useState([
    {
      titulo: "Card da notificação",
      descricao:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto, corporis consequatur! Dolor modi adipisci, officiis architecto odio neque, mollitia iure illum nisi inventore illo? Ipsa, delectus ex? Expedita, autem temporibus?",
      selecionado: false,
      perfilDisparo: "Todos",
    },
    {
      titulo: "Card da notificação",
      descricao:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto, corporis consequatur! Dolor modi adipisci, officiis architecto odio neque, mollitia iure illum nisi inventore illo? Ipsa, delectus ex? Expedita, autem temporibus?",
      selecionado: false,
      perfilDisparo: "Todos",
    },
  ]);

  const [propriedadesNotificacao, setPropriedadesNotificacao] = useState("");

  const [tituloDigitado, setTituloDigitado] = useState<string>("");
  const [conteudoDigitado, setConteudoDigitado] = useState<string>("");
  const [perfilDisparo, setPerfilDisparo] = useState("Todos");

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

  const editarHandler = () => {
    const itemSelecionado = checkNotifySelected();

    if (itemSelecionado.length <= 1 && itemSelecionado) {
      setTituloDigitado(itemSelecionado[0].titulo);
      setConteudoDigitado(itemSelecionado[0].descricao);
      setPerfilDisparo(itemSelecionado[0].perfilDisparo);

      setPropriedadesNotificacao("editar");
    }
  };

  const excluirHandler = () => {
    const itemSelecionado = checkNotifySelected();

    if (itemSelecionado.length >= 1 && itemSelecionado) {
      setPropriedadesNotificacao("excluir");
    }
  };

  const dispararHandler = () => {
    const itemSelecionado = checkNotifySelected();

    if (itemSelecionado.length >= 1 && itemSelecionado) {
      setPropriedadesNotificacao("disparar");
    }
  };

  function renderFormNotificacao(labelSubmit: string) {
    return (
      <form className="flex flex-col gap-4 px-4 sm:px-6 lg:px-8 pb-6 text-sm! min-w-0">
        <div className="flex flex-col gap-2">
          <label htmlFor="titulo-notificacao" className="text-xs sm:text-sm">
            Titulo da notificação
          </label>
          <Input
            placeholder="Escreva o titulo"
            id="titulo-notificacao"
            value={tituloDigitado}
            onChange={(e) => setTituloDigitado(e.target.value)}
            className="w-full text-xs sm:text-sm"
            required
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="conteudo-notificacao" className="text-xs sm:text-sm">
            Conteúdo da notificação
          </label>
          <Input
            required
            placeholder="Escreva o conteúdo"
            id="conteudo-notificacao"
            value={conteudoDigitado}
            onChange={(e) => setConteudoDigitado(e.target.value)}
            className="w-full text-xs sm:text-sm"
          />
        </div>

        <div className="flex flex-col gap-2 mb-2 sm:mb-4">
          <label htmlFor="permissao-usuario" className="text-xs sm:text-sm">
            Perfil do disparo
          </label>
          <NativeSelect
            id="permissao-usuario"
            className="w-full h-8 sm:h-9 px-2.5 sm:px-3 text-xs sm:text-sm"
            value={perfilDisparo}
            onChange={(e) => setPerfilDisparo(e.target.value)}
          >
            <NativeSelectOption value="Todos">Todos</NativeSelectOption>
            <NativeSelectOption value="Aluno">Aluno</NativeSelectOption>
            <NativeSelectOption value="Professor">Professor</NativeSelectOption>
            <NativeSelectOption value="Adm">Adm</NativeSelectOption>
          </NativeSelect>
        </div>

        <input
          type="submit"
          value={labelSubmit}
          className="button-dia-dashboard-check w-full! p-3!"
        />
      </form>
    );
  }

  function propriedadesScreen(): ReactNode {
    if (propriedadesNotificacao === "editar") {
      return renderFormNotificacao(
        tituloDigitado && conteudoDigitado
          ? "Atualizar conteúdo"
          : "Salvar conteúdo",
      );
    } else if (propriedadesNotificacao === "disparar") {
      return (
        <div className="flex flex-col gap-4 px-4 sm:px-6 lg:px-8 pb-6">
          <h2 className="text-sm sm:text-base">Disparar</h2>
        </div>
      );
    } else if (propriedadesNotificacao === "excluir") {
      return (
        <div className="flex flex-col gap-4 px-4 sm:px-6 lg:px-8 py-6 justify-center">
          <h2 className="text-center text-sm sm:text-base">Dejsa deletar?</h2>
          <p className="text-center text-xs sm:text-sm">
            Confirme a exlusão abaixo
          </p>

          <div className="flex flex-col gap-3 sm:gap-4">
            <button className="w-full p-3 text-center border rounded-lg text-xs sm:text-sm cursor-pointer transition-colors duration-300 bg-red-600 hover:bg-(--background-page)">
              Excluir
            </button>
            <button className="w-full p-3 text-center border rounded-lg text-xs sm:text-sm cursor-pointer transition-colors duration-300 hover:bg-gray-600 hover:text-black">
              Cancelar
            </button>
          </div>
        </div>
      );
    } else {
      return renderFormNotificacao(
        tituloDigitado && conteudoDigitado
          ? "Atualizar conteúdo"
          : "Salvar conteúdo",
      );
    }
  }

  const hasSelection = checkNotifySelected().length > 0;

  return (
    <div className="p-3 pb-24 sm:p-6 lg:p-8 flex w-full min-h-dvh lg:h-screen justify-center">
      <div className="flex flex-col-reverse lg:flex-row gap-4 w-full max-w-[1328px] min-w-0">
        {/* Coluna 1: Propriedades */}
        <section className="relative w-full lg:flex-1 lg:min-h-0 border rounded-lg overflow-y-auto min-w-0 shrink-0 lg:shrink">
          <div className="bg-(--background-page) sticky p-4 sm:p-6 lg:p-8 top-0 z-10 w-full flex flex-col gap-4">
            <h2 className="text-base sm:text-lg text-gray-300!">
              Propriedades
            </h2>
          </div>

          {propriedadesScreen()}
        </section>

        {/* Coluna 2: Histórico */}
        <section className="relative w-full lg:flex-1 lg:min-h-0 border rounded-lg overflow-y-auto min-w-0 shrink-0 lg:shrink">
          <div className="bg-(--background-page) sticky p-4 sm:p-6 lg:p-8 top-0 z-10 w-full flex flex-col gap-3 sm:gap-4">
            <h2 className="text-base sm:text-lg text-gray-300!">Histórico</h2>

            {/* Header do histórico */}
            {hasSelection && (
              <div className="notify-opt flex flex-col min-[640px]:flex-row gap-2 sm:gap-3 w-full">
                {checkNotifySelected().length <= 1 && (
                  <button
                    className="button-dia-dashboard-check w-full! min-[640px]:w-auto! min-[640px]:min-w-0! min-[640px]:flex-1 p-2.5! text-xs!"
                    onClick={editarHandler}
                  >
                    Editar
                  </button>
                )}

                <button
                  className="button-horario-dashboard w-full! min-[640px]:w-auto! min-[640px]:flex-1 hover:bg-(--bg-button-dark)! border-(--bg-button-dark)! hover:text-white! bg-(--background-page)!
                  p-2.5! text-xs!"
                  onClick={dispararHandler}
                >
                  Disparar
                </button>

                <button
                  className="button-horario-dashboard w-full! min-[640px]:w-auto! min-[640px]:flex-1 hover:font-semibold! hover:bg-[#f22416]! hover:border-[#f22416]! hover:text-white! bg-(--background-page)! p-2.5! text-xs!"
                  onClick={excluirHandler}
                >
                  Excluir
                </button>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-3 sm:gap-4 px-4 sm:px-6 lg:px-8 pb-6 min-w-0">
            {notifyListHistory.map((item, index) => (
              <div
                key={index}
                className="min-w-0"
                onClick={() => {
                  selectNotifyHistory(index);
                  setTituloDigitado("");
                  setConteudoDigitado("");
                  setPropriedadesNotificacao("");
                }}
              >
                <CardNotificacao
                  titulo={item.titulo}
                  descricao={item.descricao}
                  itemSelecionado={item.selecionado}
                />
              </div>
            ))}
          </div>
        </section>

        {/* Coluna 3: Recebidas */}
        <section className="relative w-full lg:flex-1 lg:min-h-0 border rounded-lg overflow-y-auto min-w-0 shrink-0 lg:shrink">
          <div className="bg-(--background-page) sticky p-4 sm:p-6 lg:p-8 top-0 z-10 w-full flex flex-col gap-4">
            <h2 className="text-base sm:text-lg text-gray-300!">Recebidas</h2>
          </div>

          <div className="flex flex-col gap-3 sm:gap-4 px-4 sm:px-6 lg:px-8 pt-2 pb-6 min-w-0">
            {notifyList.map((item, index) => (
              <div key={index} className="min-w-0">
                <CardNotificacao
                  hoverSelect={false}
                  titulo={item.titulo}
                  descricao={item.descricao}
                  itemSelecionado={item.selecionado}
                />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
