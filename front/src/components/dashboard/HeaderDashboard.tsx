import axios from "axios";
import { useEffect, useState } from "react";
import type {
  JSXElementConstructor,
  Key,
  ReactElement,
  ReactNode,
  ReactPortal,
} from "react";
import { NovaAula } from "./adm/desktop/NovaAula.tsx";
import { RecuperarSenha } from "@/components/dashboard/adm/desktop/RecuperarSenha.tsx";
import { NovoUsuario } from "@/components/dashboard/adm/desktop/NovoUsuario.tsx";
import { CategoriasOrigem } from "@/components/dashboard/adm/desktop/CategoriasOrigem.tsx";
import { ThemeToggleButton } from "./ThemeToggleButton.tsx";

type HeaderItem = {
  btn: boolean;
  nome: string;
  link: string;
  blank: boolean;
};

type TipoUsuario = "student" | "adm" | "teacher";

function HeaderDashboard(): ReactNode {
  const [open, setOpen] = useState<boolean>(false);
  const [tipo, setTipo] = useState<TipoUsuario | null>(null);

  const headerOpt: Record<TipoUsuario, HeaderItem[]> = {
    student: [
      {
        btn: false,
        nome: "Horarios e dias",
        link: "/dashboard",
        blank: false,
      },
      {
        btn: false,
        nome: "Aulas confirmadas",
        link: "/dashboard/student/confirmados",
        blank: false,
      },
      {
        btn: false,
        nome: "Notificações (0)",
        link: "#",
        blank: false,
      },
      {
        btn: false,
        nome: "Suporte",
        link: "#",
        blank: true,
      },
    ],

    adm: [
      {
        btn: false,
        nome: "Home",
        link: "/dashboard",
        blank: false,
      },
      {
        btn: true,
        nome: "Nova aula",
        link: "/dashboard/adm/nova-aula",
        blank: false,
      },
      {
        btn: true,
        nome: "Recuperar senha",
        link: "/dashboard/adm/recuperar-senha",
        blank: false,
      },
      {
        btn: true,
        nome: "Novo usuário",
        link: "/dashboard/adm/novo-usuario",
        blank: false,
      },
      {
        btn: true,
        nome: "Categorias e Origem",
        link: "/dashboard/adm/categorias",
        blank: false,
      },
      {
        btn: false,
        nome: "Notificação",
        link: "/dashboard/adm/notificacao",
        blank: false,
      },
    ],

    teacher: [
      {
        btn: false,
        nome: "Oportunidades",
        link: "/dashboard",
        blank: false,
      },
      {
        btn: false,
        nome: "Lista de presença",
        link: "/dashboard",
        blank: false,
      },
      {
        btn: false,
        nome: "Relatório",
        link: "/dashboard/informacoes",
        blank: false,
      },
      {
        btn: false,
        nome: "Notificações (0)",
        link: "#",
        blank: false,
      },
      {
        btn: false,
        nome: "Suporte",
        link: "#",
        blank: true,
      },
    ],
  };

  function signout(): void {
    localStorage.clear();
    window.open("/auth", "_self");
  }

  useEffect(() => {
    const token = localStorage.getItem("tokenAcesso");

    if (!token) {
      signout();
      return;
    }

    axios
      .post("http://localhost:3000/jwt/validar", { token })
      .then((response) => {
        if (response.data.error) {
          signout();
          return;
        }

        const tipoUsuario = response.data.message.tipo as TipoUsuario;

        setTipo(tipoUsuario);

        if (tipoUsuario != localStorage.getItem("tipo")) {
          signout();
          return;
        }
      })
      .catch(() => {
        signout();
      });
  }, []);

  const options = tipo ? headerOpt[tipo] : [];

  if (!options) {
    signout();
    return;
  }

  return (
    <header className="relative flex w-full items-center justify-between px-4 md:p-10 md:px-4 py-8">
      <a
        href="/dashboard"
        className="transition-transform duration-300 hover:scale-[1.1] z-102 flex items-center relative"
      >
        <img
          src="/logo.png"
          alt="logo"
          className="w-25 object-contain z-2"
          title="Tela inicial"
        />

        {open && (
          <h2
            className="
              bg-[#111]
              h-12
              flex
              items-center
              justify-end
              px-6
              w-35
              text-md
              font-bold
              text-(--border-input-light)
              text-right
              rounded-r-2xl
              rounded-l-md
              border
              border-(--border-input-light)
              border-l-0
              absolute
              right-[-5.8rem]
            "
          >
            #1000
          </h2>
        )}
      </a>

      {/* Desktop */}
      <nav className="flex max-[900px]:hidden items-center gap-8 w-full md:gap-4 lg:gap-8 justify-end">
        <div className="flex gap-4 md:gap-1 lg:gap-4">
          {options.map(
            (
              e: {
                btn: any;
                link: string | undefined;
                blank: any;
                nome:
                  | string
                  | number
                  | bigint
                  | boolean
                  | ReactElement<unknown, string | JSXElementConstructor<any>>
                  | Iterable<ReactNode>
                  | Promise<
                      | string
                      | number
                      | bigint
                      | boolean
                      | ReactPortal
                      | ReactElement<
                          unknown,
                          string | JSXElementConstructor<any>
                        >
                      | Iterable<ReactNode>
                      | null
                      | undefined
                    >
                  | null
                  | undefined;
              },
              i: Key | null | undefined,
            ) => (
              <div key={i} className="flex items-center">
                {!e.btn ? (
                  <a
                    href={e.link}
                    className="link-auth w-full text-center md:text-[0.8rem]! lg:text-[1rem]! md:p-1 lg:p-2 text-[1rem]! border-b border-b-(--background-page) p-2 transition-colors duration-300 hover:border-b-(--border-input-light) mb-0! hover:font-normal!"
                    target={e.blank ? "_blank" : "_self"}
                  >
                    {e.nome}
                  </a>
                ) : e.nome === "Recuperar senha" ? (
                  <RecuperarSenha>
                    <button
                      key={i}
                      className="link-auth w-full text-center md:text-[0.8rem]! lg:text-[1rem]! md:p-1 lg:p-2 text-[1rem]! border-b border-b-(--background-page) p-2 transition-colors duration-300 hover:border-b-(--border-input-light) mb-0! hover:font-normal! cursor-pointer"
                      onClick={() => setOpen(false)}
                    >
                      {e.nome}
                    </button>
                  </RecuperarSenha>
                ) : e.nome === "Novo usuário" ? (
                  <NovoUsuario>
                    <button
                      key={i}
                      className="link-auth w-full text-center md:text-[0.8rem]! lg:text-[1rem]! md:p-1 lg:p-2 text-[1rem]! border-b border-b-(--background-page) p-2 transition-colors duration-300 hover:border-b-(--border-input-light) mb-0! hover:font-normal! cursor-pointer"
                      onClick={() => setOpen(false)}
                    >
                      {e.nome}
                    </button>
                  </NovoUsuario>
                ) : e.nome === "Categorias e Origem" ? (
                  <CategoriasOrigem>
                    <button
                      key={i}
                      className="link-auth w-full text-center md:text-[0.8rem]! lg:text-[1rem]! md:p-1 lg:p-2 text-[1rem]! border-b border-b-(--background-page) p-2 transition-colors duration-300 hover:border-b-(--border-input-light) mb-0! hover:font-normal! cursor-pointer"
                      onClick={() => setOpen(false)}
                    >
                      {e.nome}
                    </button>
                  </CategoriasOrigem>
                ) : (
                  <NovaAula>
                    <button
                      key={i}
                      className="link-auth w-full text-center md:text-[0.8rem]! lg:text-[1rem]! md:p-1 lg:p-2 text-[1rem]! border-b border-b-(--background-page) p-2 transition-colors duration-300 hover:border-b-(--border-input-light) mb-0! hover:font-normal! cursor-pointer"
                      onClick={() => setOpen(false)}
                    >
                      {e.nome}
                    </button>
                  </NovaAula>
                )}
              </div>
            ),
          )}
        </div>

        <div className="flex gap-3">
          <ThemeToggleButton />

          <button
            type="button"
            className="submit-auth w-full max-w-40 md:text-xs! md:max-w-26 lg:max-w-30 md:px-0 lg:px-6 px-6 text-center"
            onClick={() => {
              setOpen(false);
              signout();
            }}
          >
            Desconectar
          </button>
        </div>
      </nav>

      {/* Hamburger */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="
          transition-transform
          duration-300
          hover:scale-[1.1]
          cursor-pointer
          relative
          z-[101]
          hidden
          max-[900px]:flex
          h-10
          w-10
          flex-col
          items-center
          justify-center
          gap-1.5
        "
        aria-label={open ? "Fechar menu" : "Abrir menu"}
        aria-expanded={open}
      >
        <span
          className={`h-0.5 w-6 bg-[var(--border-input-light)] transition-all duration-300 ${
            open ? "translate-y-2 rotate-45" : ""
          }`}
        />

        <span
          className={`h-0.5 w-6 bg-[var(--border-input-light)] transition-all duration-300 ${
            open ? "opacity-0" : ""
          }`}
        />

        <span
          className={`h-0.5 w-6 bg-[var(--border-input-light)] transition-all duration-300 ${
            open ? "-translate-y-2 -rotate-45" : ""
          }`}
        />
      </button>

      {/* Mobile Menu */}
      <div
        className={`
          px-[4rem]
          inset-0
          bg-[var(--background-page)]
          z-[100]
          h-screen
          w-full
          flex-col
          items-center
          justify-center
          pt-[20%]
          gap-2
          transition-all
          duration-300
          hidden
          max-[900px]:flex
          max-[900px]:fixed
          ${
            open
              ? "visible translate-x-0 opacity-100"
              : "invisible translate-x-full opacity-0"
          }
        `}
      >
        {options.map((e, i) => (
          <a
            key={i}
            href={e.link}
            className="link-auth pb-1 w-full text-center text-md! md:text-lg! border-b border-b-[var(--background-page)] w-fit! transition-colors duration-300 hover:border-b-[var(--border-input-light)]"
            target={e.blank ? "_blank" : "_self"}
            onClick={() => setOpen(false)}
          >
            {e.nome}
          </a>
        ))}

        <button
          type="button"
          className="submit-auth w-full text-center text-md! md:text-lg!"
          onClick={() => {
            setOpen(false);
            signout();
          }}
        >
          Desconectar
        </button>
      </div>
    </header>
  );
}

export default HeaderDashboard;
