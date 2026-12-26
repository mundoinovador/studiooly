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
import type { ReactElement } from "react";

export function PopupContainer({ children }: { children: ReactElement }) {
  return (
    <AlertDialog>
      <AlertDialogTrigger render={children} />

      <AlertDialogContent
        className={
          "z-[280] flex flex-col min-h-[40vh] justify-between bg-[var(--background-page)] max-w-[40vw] shadow-lg shadow-[#7c4805]"
        }
      >
        <AlertDialogHeader className="flex flex-col p-10 pb-6">
          <AlertDialogTitle className="text-left text-lg">
            Confirmar participação na aula
          </AlertDialogTitle>
          <AlertDialogDescription className="text-left mb-4">
            Por aqui você confirma sua participação, atenção com o horário e
            endereço da aula, chegando lá você pode usar seu mesmo acesso na
            catraca, confira o endereço abaixo:
          </AlertDialogDescription>
          <main>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3659.16337079797!2d-46.666866324548636!3d-23.490624358997096!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cef7fb126aca83%3A0x5b637bcc774e61d8!2sStudio%20Oly!5e0!3m2!1spt-BR!2sbr!4v1795508731111!5m2!1spt-BR!2sbr"
              width="360"
              height="220"
              className="rounded-lg mb-6"
              loading="lazy"
            ></iframe>

            <div className="flex">
              <a
                href="https://maps.google.com/maps?ll=-23.490629,-46.664291&z=16&t=m&hl=pt-BR&gl=BR&mapclient=embed&cid=6585243198250967512"
                className="link-auth w-full text-center md:text-[0.8rem]! lg:text-[1rem]! md:p-1 lg:p-2 text-[1rem]! border-b border-b-[var(--background-page)] w-fit! p-2 transition-colors duration-300 hover:border-b-[var(--border-input-light)] mb-0! hover:font-normal!"
                target="_blank"
              >
                Abrir no mapa
              </a>

              <button className="link-auth w-full text-center md:text-[0.8rem]! lg:text-[1rem]! md:p-1 lg:p-2 text-[1rem]! border-b border-b-[var(--background-page)] w-fit! p-2 transition-colors duration-300 hover:border-b-[var(--border-input-light)] mb-0! hover:font-normal! cursor-pointer">
                Copiar endereço
              </button>
            </div>
          </main>
        </AlertDialogHeader>

        <div className="flex p-4 pt-0 gap-6">
          <AlertDialogAction className="button-dia-dashboard-check w-[40%]!">
            Confirmar
          </AlertDialogAction>
          <AlertDialogCancel className="button-horario-dashboard w-[40%]!">
            Desistir
          </AlertDialogCancel>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
