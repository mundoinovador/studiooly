import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@components/ui/alert-dialog";
import { Field, FieldGroup, FieldLabel, FieldSet } from "@components/ui/field";
import { Input } from "@components/ui/input";
import { NativeSelect, NativeSelectOption } from "@components/ui/native-select";
import { Slider } from "@components/ui/slider";
import { DataTable, type Payment } from "./DataTable.tsx";
import { useState, type ReactElement } from "react";

type NovaAulaProps = {
  children: ReactElement;
  pathUrl?: string;
  titleLegend?: string;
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

export function NovaAula({ children, pathUrl, titleLegend }: NovaAulaProps) {
  const [data, setData] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const [nomeAula, setNomeAula] = useState("");
  const [diaSemana, setDiaSemana] = useState("Terça-feira");
  const [horario, setHorario] = useState("12:00");
  const [limiteAlunos, setLimiteAlunos] = useState<number[]>([9]);
  const [tipoAula, setTipoAula] = useState("Crossfit");

  async function carregarDados() {
    if (loaded || loading) return;

    setLoading(true);
    try {
      const result = await getData();

      setData(result);
      setLoaded(true);
    } catch (error) {
      console.error("Erro ao carregar alunos:", error);
    } finally {
      setLoading(false);
    }
  }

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

  return (
    <AlertDialog>
      <AlertDialogTrigger render={children} onClick={carregarDados} />

      <AlertDialogContent
        className={
          "z-[160] flex flex-col justify-between w-[95vw] sm:w-[90vw] max-w-[1200px] min-h-[40vh] max-h-[92dvh] p-0 overflow-y-auto bg-[var(--background-page)] shadow-lg shadow-[#7c4805] border border-[#7c4805]"
        }
      >
        <AlertDialogHeader className="flex flex-col p-4 sm:p-6 md:p-8 lg:p-10 gap-3 sm:gap-4">
          <div className="flex justify-between items-start gap-3">
            <div className="flex flex-col min-w-0">
              <AlertDialogTitle className="text-left text-sm sm:text-base md:text-lg">
                {titleLegend ?? "Criar nova aula"}
              </AlertDialogTitle>

              <AlertDialogDescription className="text-left text-xs sm:text-sm mb-2 sm:mb-4 w-full min-[900px]:max-w-[65%]">
                Preencha os campos, os alunos receberam as aulas de acordo com a
                sua categoria, para editar, remover ou até criar novas
                categorias acesse{" "}
                <a
                  href={pathUrl ?? "/dashboard/adm/categoria"}
                  className="font-bold"
                >
                  Gerenciar categorias
                </a>
              </AlertDialogDescription>
            </div>

            <div className="shrink-0">
              <AlertDialogCancel className="button-horario-dashboard w-8! h-8! sm:w-10! sm:h-10! text-xs sm:text-sm hover:bg-[var(--bg-button-dark)]! hover:border-[var(--bg-button-dark)]! hover:text-white! bg-[var(--background-page)]!">
                X
              </AlertDialogCancel>
            </div>
          </div>

          <main className="flex flex-col gap-6 sm:gap-8 w-full">
            <div className="flex flex-col min-[900px]:flex-row gap-6 sm:gap-8 min-[900px]:gap-10 w-full">
              <div className="flex flex-col gap-6 sm:gap-8 w-full min-[900px]:w-[42%] shrink-0">
                <form
                  id="nova-aula-form"
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-3 sm:gap-4 w-full"
                >
                  <FieldGroup className="gap-3 sm:gap-5 w-full">
                    <FieldSet>
                      <FieldGroup className="gap-4 sm:gap-5">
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
                            className="h-9 px-3 text-xs sm:text-sm w-full"
                          />
                        </Field>

                        <Field className="gap-1.5 sm:gap-2">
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
                            className="w-full h-9 px-3 text-xs sm:text-sm"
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
                            className="h-9 px-3 text-xs sm:text-sm w-full"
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
                            className="w-full h-9 px-3 text-xs sm:text-sm"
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

                <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2.5 sm:gap-3 w-full">
                  <AlertDialogAction
                    onClick={handleSubmit}
                    className="button-dia-dashboard-check w-full! sm:w-auto! p-3"
                  >
                    Salvar aula
                  </AlertDialogAction>

                  <AlertDialogCancel
                    type="button"
                    onClick={handleLimpar}
                    className="button-horario-dashboard w-full! sm:w-auto! hover:font-semibold! p-3 hover:bg-[#f22416]! hover:border-[#f22416]! hover:text-white! bg-[var(--background-page)]!"
                  >
                    Excluir
                  </AlertDialogCancel>

                  <AlertDialogCancel className="button-horario-dashboard w-full! sm:w-auto! p-3 hover:bg-[var(--bg-button-dark)]! hover:border-[var(--bg-button-dark)]! hover:text-white! bg-[var(--background-page)]!">
                    Cancelar
                  </AlertDialogCancel>
                </div>
              </div>

              <div className="w-full min-[900px]:flex-1 min-w-0 overflow-x-auto">
                {loading ? (
                  <p className="text-xs sm:text-sm">Carregando...</p>
                ) : (
                  <DataTable data={data} />
                )}
              </div>
            </div>
          </main>
        </AlertDialogHeader>
      </AlertDialogContent>
    </AlertDialog>
  );
}
