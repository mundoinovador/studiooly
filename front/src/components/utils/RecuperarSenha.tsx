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
import { useState, type ReactElement } from "react";

type RecuperarSenhaProps = {
  children: ReactElement;
  titleLegend?: string;
  acessoInicial?: string;
  onOpen?: () => void;
  onConfirm?: (payload: {
    acessoOuEmail: string;
    novaSenha: string;
    confirmarSenha: string;
  }) => void;
  onDelete?: () => void;
  onCancel?: () => void;
};

export function RecuperarSenha({
  children,
  titleLegend,
  acessoInicial = "",
  onOpen,
  onConfirm,
  onDelete,
  onCancel,
}: RecuperarSenhaProps) {
  const [acessoOuEmail, setAcessoOuEmail] = useState(acessoInicial);
  const [novaSenha, setNovaSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");

  function handleOpen() {
    onOpen?.();
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onConfirm?.({ acessoOuEmail, novaSenha, confirmarSenha });
  }

  function handleConfirm() {
    onConfirm?.({ acessoOuEmail, novaSenha, confirmarSenha });
  }

  function handleDelete() {
    onDelete?.();
  }

  function handleCancel() {
    onCancel?.();
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger render={children} onClick={handleOpen} />

      <AlertDialogContent
        className={
          "z-[50] flex flex-col min-h-[40vh] justify-between max-w-[92vw] sm:max-w-[85vw] md:max-w-[65vw] lg:max-w-[52vw] max-h-[92dvh] overflow-y-auto bg-[var(--background-page)] shadow-lg shadow-[#7c4805] border border-[#7c4805]"
        }
      >
        <AlertDialogHeader className="flex flex-col p-4 sm:p-6 md:p-10 pb-4 sm:pb-6 gap-3 sm:gap-4">
          <div className="flex justify-between items-start gap-2">
            <div className="flex flex-col min-w-0">
              <AlertDialogTitle className="text-left text-sm sm:text-base md:text-lg">
                {titleLegend ?? "Recuperar senha"}
              </AlertDialogTitle>

              <AlertDialogDescription className="text-left text-xs sm:text-sm mb-3 sm:mb-6 max-w-full max-[900px]:max-w-full md:max-w-[85%]">
                Confira os dados do aluno ou professor pelo número de acesso
                solicitado antes de redefinir ou excluir a solicitação.
              </AlertDialogDescription>
            </div>

            <div className="shrink-0">
              <AlertDialogCancel
                onClick={handleCancel}
                className="button-horario-dashboard w-8! h-8! sm:w-10! sm:h-10! text-xs sm:text-sm hover:bg-[var(--bg-button-dark)]! hover:border-[var(--bg-button-dark)]! hover:text-white! bg-[var(--background-page)]!"
              >
                X
              </AlertDialogCancel>
            </div>
          </div>

          <main className="flex flex-col gap-6 sm:gap-8">
            <div className="flex flex-col gap-6 sm:gap-8 w-full">
              <form
                id="recuperar-senha-form"
                onSubmit={handleSubmit}
                className="flex flex-col gap-3 sm:gap-4 w-full"
              >
                <FieldGroup className="gap-3 sm:gap-5 w-full">
                  <FieldSet>
                    <FieldGroup className="gap-3 sm:gap-5">
                      <Field className="gap-1.5 sm:gap-2">
                        <FieldLabel
                          htmlFor="acesso-email"
                          className="text-xs sm:text-sm"
                        >
                          Acesso / Email
                        </FieldLabel>
                        <Input
                          id="acesso-email"
                          type="text"
                          value={acessoOuEmail}
                          onChange={(e) => setAcessoOuEmail(e.target.value)}
                          placeholder="Digite o acesso ou email"
                          className="h-8 sm:h-9 px-2.5 sm:px-3 text-xs sm:text-sm"
                        />
                      </Field>

                      <Field className="gap-1.5 sm:gap-2">
                        <FieldLabel
                          htmlFor="nova-senha"
                          className="text-xs sm:text-sm"
                        >
                          Nova senha
                        </FieldLabel>
                        <Input
                          id="nova-senha"
                          type="password"
                          value={novaSenha}
                          onChange={(e) => setNovaSenha(e.target.value)}
                          placeholder="Digite a nova senha"
                          className="h-8 sm:h-9 px-2.5 sm:px-3 text-xs sm:text-sm"
                        />
                      </Field>

                      <Field className="gap-1.5 sm:gap-2">
                        <FieldLabel
                          htmlFor="confirmar-senha"
                          className="text-xs sm:text-sm"
                        >
                          Confirmar senha
                        </FieldLabel>
                        <Input
                          id="confirmar-senha"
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

              <div className="flex flex-col sm:flex-row max-[900px]:flex-col gap-2.5 sm:gap-4">
                <AlertDialogAction
                  type="submit"
                  form="recuperar-senha-form"
                  onClick={handleConfirm}
                  className="button-dia-dashboard-check max-[900px]:w-full! lg:w-auto! p-3"
                >
                  Confirmar
                </AlertDialogAction>

                <AlertDialogCancel
                  type="button"
                  onClick={handleCancel}
                  className="button-horario-dashboard max-[900px]:w-full! lg:w-auto! p-3 hover:bg-[var(--bg-button-dark)]! hover:border-[var(--bg-button-dark)]! hover:text-white! bg-[var(--background-page)]!"
                >
                  Cancelar
                </AlertDialogCancel>

                <AlertDialogCancel
                  type="button"
                  onClick={handleDelete}
                  className="button-horario-dashboard max-[900px]:w-full! lg:w-auto! hover:font-semibold! p-3 hover:bg-[#f22416]! hover:border-[#f22416]! hover:text-white! bg-[var(--background-page)]!"
                >
                  Deletar
                </AlertDialogCancel>
              </div>
            </div>
          </main>
        </AlertDialogHeader>
      </AlertDialogContent>
    </AlertDialog>
  );
}
