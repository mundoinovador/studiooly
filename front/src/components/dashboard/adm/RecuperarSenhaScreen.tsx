import * as React from "react";
import { useState } from "react";
import { Field, FieldGroup, FieldLabel, FieldSet } from "@components/ui/field";
import { Input } from "@components/ui/input";

type RecuperarSenhaScreenProps = {
  titleLegend?: string;
  acessoInicial?: string;
  onConfirm?: (payload: {
    acessoOuEmail: string;
    novaSenha: string;
    confirmarSenha: string;
  }) => void;
  onDelete?: () => void;
  onCancel?: () => void;
};

export function RecuperarSenhaScreen({
  titleLegend,
  acessoInicial = "",
  onConfirm,
  onDelete,
  onCancel,
}: RecuperarSenhaScreenProps) {
  const [acessoOuEmail, setAcessoOuEmail] = useState(acessoInicial);
  const [novaSenha, setNovaSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onConfirm?.({ acessoOuEmail, novaSenha, confirmarSenha });
  }

  function handleDelete() {
    onDelete?.();
  }

  function handleCancel() {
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
    <section className="w-full max-[500px]:w-full max-[500px]:max-w-none sm:max-w-[90vw] md:max-w-[75vw] lg:max-w-[60vw] my-4 sm:my-6 lg:my-10 lg:mb-20 min-h-[40vh] flex flex-col justify-between bg-[var(--background-page)]">
      <div className="flex flex-col px-2 sm:px-4 md:px-8 py-4 sm:py-6 gap-3 sm:gap-4">
        <div className="flex flex-col min-w-0">
          <h1 className="text-left font-bold text-sm sm:text-base md:text-lg lg:text-2xl">
            {titleLegend ?? "Recuperar senha"}
          </h1>

          <p className="text-left text-[var(--text-desc)] text-xs sm:text-sm mb-3 sm:mb-6 max-w-full max-[900px]:max-w-full md:max-w-[85%]">
            Confira os dados do aluno ou professor pelo número de acesso
            solicitado antes de redefinir ou excluir a solicitação.
          </p>
        </div>

        <main className="flex flex-col gap-6 sm:gap-8">
          <div className="flex flex-col gap-6 sm:gap-8 w-full">
            <form
              id="recuperar-senha-screen-form"
              onSubmit={handleSubmit}
              className="flex flex-col gap-3 sm:gap-4 w-full"
            >
              <FieldGroup className="gap-3 sm:gap-5 w-full">
                <FieldSet>
                  <FieldGroup className="gap-3 sm:gap-5">
                    <Field className="gap-1.5 sm:gap-2">
                      <FieldLabel
                        htmlFor="screen-acesso-email"
                        className="text-xs sm:text-sm"
                      >
                        Acesso / Email
                      </FieldLabel>
                      <Input
                        id="screen-acesso-email"
                        type="text"
                        value={acessoOuEmail}
                        onChange={(e) => setAcessoOuEmail(e.target.value)}
                        placeholder="Digite o acesso ou email"
                        className="h-8 sm:h-9 px-2.5 sm:px-3 text-xs sm:text-sm"
                      />
                    </Field>

                    <Field className="gap-1.5 sm:gap-2">
                      <FieldLabel
                        htmlFor="screen-nova-senha"
                        className="text-xs sm:text-sm"
                      >
                        Nova senha
                      </FieldLabel>
                      <Input
                        id="screen-nova-senha"
                        type="password"
                        value={novaSenha}
                        onChange={(e) => setNovaSenha(e.target.value)}
                        placeholder="Digite a nova senha"
                        className="h-8 sm:h-9 px-2.5 sm:px-3 text-xs sm:text-sm"
                      />
                    </Field>

                    <Field className="gap-1.5 sm:gap-2">
                      <FieldLabel
                        htmlFor="screen-confirmar-senha"
                        className="text-xs sm:text-sm"
                      >
                        Confirmar senha
                      </FieldLabel>
                      <Input
                        id="screen-confirmar-senha"
                        type="password"
                        value={confirmarSenha}
                        onChange={(e) => setConfirmarSenha(e.target.value)}
                        placeholder="Confirme a nova senha"
                        className="h-8 sm:h-9 px-2.5 sm:px-3 text-xs sm:text-sm"
                      />
                    </Field>
                  </FieldGroup>
                </FieldSet>
              </FieldGroup>
            </form>

            <div className="flex flex-col sm:flex-row max-[900px]:flex-col gap-2.5 sm:gap-4 w-full">
              <button
                type="submit"
                form="recuperar-senha-screen-form"
                className="button-dia-dashboard-check max-[900px]:w-full! lg:w-auto! p-3"
              >
                Confirmar
              </button>

              <button
                type="button"
                onClick={handleCancel}
                className="button-horario-dashboard max-[900px]:w-full! lg:w-auto! p-3 hover:bg-[var(--bg-button-dark)]! hover:border-[var(--bg-button-dark)]! hover:text-white! bg-[var(--background-page)]!"
              >
                Cancelar
              </button>

              <button
                type="button"
                onClick={handleDelete}
                className="button-horario-dashboard max-[900px]:w-full! lg:w-auto! hover:font-semibold! p-3 hover:bg-[#f22416]! hover:border-[#f22416]! hover:text-white! bg-[var(--background-page)]!"
              >
                Deletar
              </button>
            </div>
          </div>
        </main>
      </div>
    </section>
  );
}

export default RecuperarSenhaScreen;
