import * as React from "react";
import { useEffect, useState } from "react";
import { Field, FieldGroup, FieldLabel, FieldSet } from "@components/ui/field";
import { Input } from "@components/ui/input";
import { NativeSelect, NativeSelectOption } from "@components/ui/native-select";
import { Slider } from "@components/ui/slider";
import {
  DataTable,
  type Payment,
} from "@/components/dashboard/adm/desktop/DataTable";

type NovaAulaScreenProps = {
  pathUrl?: string;
  titleLegend?: string;
  onCancel?: () => void;
};

async function getData(): Promise<Payment[]> {
  return [
    { acesso: "Aluno 01", nome: "João", email: "joao@email.com" },
    { acesso: "Aluno 02", nome: "Maria", email: "maria@email.com" },
    { acesso: "Aluno 02", nome: "Maria", email: "maria@email.com" },
    { acesso: "Aluno 02", nome: "Maria", email: "maria@email.com" },
    { acesso: "Aluno 02", nome: "Maria", email: "maria@email.com" },
    { acesso: "Aluno 02", nome: "Maria", email: "maria@email.com" },
    { acesso: "Aluno 02", nome: "Maria", email: "maria@email.com" },
  ];
}

export function NovaAulaScreen({
  pathUrl,
  titleLegend,
  onCancel,
}: NovaAulaScreenProps) {
  const [data, setData] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(false);

  const [nomeAula, setNomeAula] = useState("");
  const [diaSemana, setDiaSemana] = useState("Terça-feira");
  const [horario, setHorario] = useState("12:00");
  const [limiteAlunos, setLimiteAlunos] = useState<number[]>([9]);
  const [tipoAula, setTipoAula] = useState("Crossfit");

  useEffect(() => {
    let active = true;

    async function carregarDados() {
      setLoading(true);
      try {
        const result = await getData();
        if (active) {
          setData(result);
        }
      } catch (error) {
        console.error("Erro ao carregar alunos:", error);
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    carregarDados();

    return () => {
      active = false;
    };
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Lógica de guardar aula aqui
  }

  function handleLimpar() {
    setNomeAula("");
    setDiaSemana("Terça-feira");
    setHorario("12:00");
    setLimiteAlunos([9]);
    setTipoAula("Crossfit");
  }

  function handleCancelar() {
    if (onCancel) {
      onCancel();
      return;
    }

    if (typeof window !== "undefined") {
      if (window.history.length > 1) {
        window.history.back();
      } else {
        window.location.href = "/dashboard";
      }
    }
  }

  return (
    <section className="w-full max-[500px]:w-full max-[500px]:max-w-none sm:max-w-[90vw] md:max-w-[85vw] my-4 sm:my-6 lg:my-10 lg:mb-20 min-h-[40vh] flex flex-col justify-between bg-(--background-page)">
      <div className="flex flex-col px-2 sm:px-4 md:px-8 py-4 sm:py-6 gap-3 sm:gap-4">
        <div className="flex flex-col min-w-0">
          <h1 className="text-left font-bold text-sm sm:text-base md:text-lg lg:text-2xl">
            {titleLegend ?? "Criar nova aula"}
          </h1>

          <p className="text-left text-(--text-desc) text-xs sm:text-sm mb-3 sm:mb-6 max-w-full max-[900px]:max-w-full md:max-w-[65%]">
            Preencha os campos, os alunos receberam as aulas de acordo com a sua
            categoria, para editar, remover ou até criar novas categorias acesse{" "}
            <a href={pathUrl ?? "/dashboard/categoria"} className="font-bold">
              Gerenciar categorias
            </a>
          </p>
        </div>

        <main className="flex flex-col gap-6 sm:gap-10 md:gap-12">
          <div className="flex flex-row max-[900px]:flex-col gap-6 sm:gap-8 md:gap-10 w-full">
            <div className="flex flex-col gap-8 sm:gap-14 w-[42%] max-[900px]:w-full">
              <form
                id="nova-aula-form"
                onSubmit={handleSubmit}
                className="flex flex-col gap-3 sm:gap-4 w-full"
              >
                <FieldGroup className="gap-3 sm:gap-5 w-full">
                  <FieldSet>
                    <FieldGroup className="gap-3 sm:gap-5">
                      <Field className="gap-1.5 sm:gap-2">
                        <FieldLabel
                          htmlFor="nome-aula"
                          className="text-xs sm:text-sm"
                        >
                          Nome da aula
                        </FieldLabel>
                        <Input
                          id="nome-aula"
                          value={nomeAula}
                          onChange={(e) => setNomeAula(e.target.value)}
                          placeholder="Digite o nome da aula"
                          className="h-8 sm:h-9 px-2.5 sm:px-3 text-xs sm:text-sm"
                        />
                      </Field>

                      <Field className="gap-1.5 sm:gap-2 w-full">
                        <FieldLabel
                          htmlFor="dia-semana"
                          className="text-xs sm:text-sm"
                        >
                          Dia da semana
                        </FieldLabel>
                        <NativeSelect
                          id="dia-semana"
                          value={diaSemana}
                          onChange={(e) => setDiaSemana(e.target.value)}
                          className="w-full h-8 sm:h-9 px-2.5 sm:px-3 text-xs sm:text-sm max-w-auto! m-0!"
                        >
                          <NativeSelectOption value="Segunda-feira">
                            Segunda-feira
                          </NativeSelectOption>
                          <NativeSelectOption value="Terça-feira">
                            Terça-feira
                          </NativeSelectOption>
                          <NativeSelectOption value="Quarta-feira">
                            Quarta-feira
                          </NativeSelectOption>
                          <NativeSelectOption value="Quinta-feira">
                            Quinta-feira
                          </NativeSelectOption>
                          <NativeSelectOption value="Sexta-feira">
                            Sexta-feira
                          </NativeSelectOption>
                          <NativeSelectOption value="Sábado">
                            Sábado
                          </NativeSelectOption>
                        </NativeSelect>
                      </Field>

                      <Field className="gap-1.5 sm:gap-2">
                        <FieldLabel
                          htmlFor="horario-aula"
                          className="text-xs sm:text-sm"
                        >
                          Horário
                        </FieldLabel>
                        <Input
                          id="horario-aula"
                          value={horario}
                          onChange={(e) => setHorario(e.target.value)}
                          placeholder="12:00"
                          className="h-8 sm:h-9 px-2.5 sm:px-3 text-xs sm:text-sm"
                        />
                      </Field>

                      <Field className="gap-2 sm:gap-3 py-1">
                        <div className="flex justify-center text-xs sm:text-sm">
                          <span>
                            Limite de alunos:{" "}
                            <strong className="font-semibold">
                              {limiteAlunos[0]}
                            </strong>
                          </span>
                        </div>
                        <Slider
                          value={limiteAlunos}
                          onValueChange={(value) =>
                            setLimiteAlunos(
                              Array.isArray(value)
                                ? [...value]
                                : [Number(value)],
                            )
                          }
                          min={1}
                          max={50}
                          step={1}
                          className="w-full"
                        />
                      </Field>

                      <Field className="gap-1.5 sm:gap-2">
                        <FieldLabel
                          htmlFor="tipo-aula"
                          className="text-xs sm:text-sm"
                        >
                          Tipo de aula
                        </FieldLabel>
                        <NativeSelect
                          id="tipo-aula"
                          value={tipoAula}
                          onChange={(e) => setTipoAula(e.target.value)}
                          className="w-full h-8 sm:h-9 px-2.5 sm:px-3 text-xs sm:text-sm"
                        >
                          <NativeSelectOption value="Crossfit">
                            Crossfit
                          </NativeSelectOption>
                          <NativeSelectOption value="Pilates">
                            Pilates
                          </NativeSelectOption>
                        </NativeSelect>
                      </Field>
                    </FieldGroup>
                  </FieldSet>
                </FieldGroup>
              </form>

              <div className="flex flex-col sm:flex-row max-[900px]:flex-col gap-2.5 sm:gap-4 w-full">
                <button
                  type="submit"
                  form="nova-aula-form"
                  className="button-dia-dashboard-check max-[900px]:w-full! lg:w-auto! p-3"
                >
                  Salvar aula
                </button>

                <button
                  type="button"
                  onClick={handleLimpar}
                  className="button-horario-dashboard max-[900px]:w-full! lg:w-auto! hover:font-semibold! p-3 hover:bg-[#f22416]! hover:border-[#f22416]! hover:text-white! bg-[var(--background-page)]!"
                >
                  Excluir
                </button>

                <button
                  type="button"
                  onClick={handleCancelar}
                  className="button-horario-dashboard max-[900px]:w-full! lg:w-auto! p-3 hover:bg-[var(--bg-button-dark)]! hover:border-[var(--bg-button-dark)]! hover:text-white! bg-[var(--background-page)]!"
                >
                  Cancelar
                </button>
              </div>
            </div>

            <div className="w-[58%] max-[900px]:w-full min-w-0">
              {loading ? (
                <p className="text-xs sm:text-sm">Carregando...</p>
              ) : (
                <DataTable data={data} />
              )}
            </div>
          </div>
        </main>
      </div>
    </section>
  );
}

export default NovaAulaScreen;
