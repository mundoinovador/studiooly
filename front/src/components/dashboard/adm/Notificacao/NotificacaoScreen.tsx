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

  function propriedadesScreen(): ReactNode {
    if (propriedadesNotificacao === "editar") {
      return (
        <form className="flex flex-col gap-4 p-8 py-0 text-sm!">
          <div className="flex flex-col gap-2">
            <label htmlFor="titulo-notificacao">Titulo da notificação</label>
            <Input
              placeholder="Escreva o titulo"
              id="titulo-notificacao"
              value={tituloDigitado}
              onChange={(e) => setTituloDigitado(e.target.value)}
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="conteudo-notificacao">
              Conteúdo da notificação
            </label>
            <Input
              required
              placeholder="Escreva o conteúdo"
              id="conteudo-notificacao"
              value={conteudoDigitado}
              onChange={(e) => setConteudoDigitado(e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-2 mb-4">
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
              <NativeSelectOption value="Professor">
                Professor
              </NativeSelectOption>
              <NativeSelectOption value="Adm">Adm</NativeSelectOption>
            </NativeSelect>
          </div>

          {tituloDigitado && conteudoDigitado ? (
            <input
              type="submit"
              value="Atualizar conteúdo"
              className="button-dia-dashboard-check w-full! max-[900px]:w-full! p-3!"
            />
          ) : (
            <input
              type="submit"
              value="Salvar conteúdo"
              className="button-dia-dashboard-check w-full! max-[900px]:w-full! p-3!"
            />
          )}
        </form>
      );
    } else if (propriedadesNotificacao === "disparar") {
      return (
        <div className="flex flex-col gap-4 p-8 py-0">
          <h2>Disparar</h2>
        </div>
      );
    } else if (propriedadesNotificacao === "excluir") {
      return (
        <div className="flex flex-col gap-4 p-8 py-0 h-[60%] justify-center">
          <h2 className="text-center">Dejsa deletar?</h2>
          <p className="text-center">Confirme a exlusão abaixo</p>

          <div className="flex flex-col gap-4">
            <button className="w-full p-3 text-center border rounded-lg text-sm cursor-pointer transition-colors duration-300 bg-red-600 hover:bg-(--background-page)">
              Excluir
            </button>
            <button className="w-full p-3 text-center border rounded-lg text-sm cursor-pointer transition-colors duration-300 hover:bg-gray-600 hover:text-black">
              Cancelar
            </button>
          </div>
        </div>
      );
    } else {
      return (
        <form className="flex flex-col gap-4 p-8 py-0 text-sm!">
          <div className="flex flex-col gap-2">
            <label htmlFor="titulo-notificacao">Titulo da notificação</label>
            <Input
              placeholder="Escreva o titulo"
              id="titulo-notificacao"
              value={tituloDigitado}
              onChange={(e) => setTituloDigitado(e.target.value)}
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="conteudo-notificacao">
              Conteúdo da notificação
            </label>
            <Input
              required
              placeholder="Escreva o conteúdo"
              id="conteudo-notificacao"
              value={conteudoDigitado}
              onChange={(e) => setConteudoDigitado(e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-2 mb-4">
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
              <NativeSelectOption value="Professor">
                Professor
              </NativeSelectOption>
              <NativeSelectOption value="Adm">Adm</NativeSelectOption>
            </NativeSelect>
          </div>

          {tituloDigitado && conteudoDigitado ? (
            <input
              type="submit"
              value="Atualizar conteúdo"
              className="button-dia-dashboard-check w-full! max-[900px]:w-full! p-3!"
            />
          ) : (
            <input
              type="submit"
              value="Salvar conteúdo"
              className="button-dia-dashboard-check w-full! max-[900px]:w-full! p-3!"
            />
          )}
        </form>
      );
    }
  }

  return (
    <div className="p-8 flex w-full h-screen justify-center">
      <div className="flex gap-4 max-w-332">
        <div className="relative w-full border rounded-lg overflow-auto">
          <div className="bg-(--background-page) sticky p-8 top-0 w-full flex flex-col gap-4">
            <h2 className="text-lg text-gray-300!">Propriedades</h2>
          </div>

          {propriedadesScreen()}
        </div>

        <div className="relative overflow-y-auto w-full border rounded-lg">
          <div className="bg-(--background-page) sticky p-8 top-0 w-full flex flex-col gap-4">
            <h2 className="text-lg text-gray-300!">Histórico</h2>

            {/* Header do histórico */}
            <div
              className="notify-opt flex flex-col sm:flex-row max-[900px]:flex-col gap-2! sm:gap-4 w-full"
              style={
                checkNotifySelected()[0]
                  ? { display: "flex" }
                  : { display: "none" }
              }
            >
              {checkNotifySelected().length <= 1 ? (
                <button
                  className="button-dia-dashboard-check max-[900px]:w-full! p-2.5! text-xs!"
                  onClick={editarHandler}
                >
                  Editar
                </button>
              ) : (
                <></>
              )}

              <button
                className="button-horario-dashboard max-[900px]:w-full! hover:bg-(--bg-button-dark)! border-(--bg-button-dark)! hover:text-white! bg-(--background-page)! p-2.5! text-xs!"
                onClick={dispararHandler}
              >
                Disparar
              </button>

              <button
                className="button-horario-dashboard max-[900px]:w-full! hover:font-semibold! hover:bg-[#f22416]! hover:border-[#f22416]! hover:text-white! bg-(--background-page)! p-2.5! text-xs!"
                onClick={excluirHandler}
              >
                Excluir
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-4 p-8 py-0">
            {notifyListHistory.map((item, index) => (
              <div
                key={index}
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
    </div>
  );
}
