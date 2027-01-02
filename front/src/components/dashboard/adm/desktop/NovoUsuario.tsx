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
import { Button } from "@components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@components/ui/dropdown-menu";
import { Field, FieldGroup, FieldLabel, FieldSet } from "@components/ui/field";
import { Input } from "@components/ui/input";
import { NativeSelect, NativeSelectOption } from "@components/ui/native-select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@components/ui/table";
import {
  createColumnHelper,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  columnFilteringFeature,
  columnVisibilityFeature,
  rowPaginationFeature,
  rowSortingFeature,
  filterFn_includesString,
  sortFn_alphanumeric,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";
import { ArrowUpDown, ChevronDown, MoreHorizontal } from "lucide-react";
import { useEffect, useMemo, useState, type ReactElement } from "react";

export type PermissaoUsuario = "Adm" | "Aluno" | "Professor";

export type Usuario = {
  id: string;
  permissao: PermissaoUsuario;
  acesso: string;
  nome: string;
  email: string;
  origem?: string;
  categoriaProfessor?: string;
};

type NovoUsuarioProps = {
  children: ReactElement;
  pathUrl?: string;
  titleLegend?: string;
  origens?: string[];
  categorias?: string[];
  onSave?: (usuario: Omit<Usuario, "id">, editingId: string | null) => void;
  onDelete?: (selectedIds: string[]) => void;
};

const ORIGENS_PADRAO = ["Gympass", "Fixo", "TotalPass", "Avulso"];
const CATEGORIAS_PADRAO = ["Crossfit", "Pilates"];

async function getUsuarios(): Promise<Usuario[]> {
  return [
    {
      id: "1",
      permissao: "Aluno",
      acesso: "1001",
      nome: "João Silva",
      email: "joao@email.com",
      origem: "Gympass",
    },
    {
      id: "2",
      permissao: "Professor",
      acesso: "2001",
      nome: "Maria Souza",
      email: "maria@email.com",
      categoriaProfessor: "Crossfit",
    },
    {
      id: "3",
      permissao: "Adm",
      acesso: "3001",
      nome: "Carlos Lima",
      email: "carlos@email.com",
    },
    {
      id: "4",
      permissao: "Aluno",
      acesso: "1002",
      nome: "Ana Costa",
      email: "ana@email.com",
      origem: "Fixo",
    },
  ];
}

const features = tableFeatures({
  columnFilteringFeature,
  columnVisibilityFeature,
  rowPaginationFeature,
  rowSortingFeature,
  filteredRowModel: createFilteredRowModel(),
  sortedRowModel: createSortedRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  filterFns: {
    includesString: filterFn_includesString,
  },
  sortFns: {
    alphanumeric: sortFn_alphanumeric,
  },
});

const columnHelper = createColumnHelper<typeof features, Usuario>();

async function copiarTexto(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch (error) {
    console.error("Erro ao copiar:", error);
  }
}

export function NovoUsuario({
  children,
  pathUrl,
  titleLegend,
  origens = ORIGENS_PADRAO,
  categorias = CATEGORIAS_PADRAO,
  onSave,
  onDelete,
}: NovoUsuarioProps) {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [loading, setLoading] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [permissao, setPermissao] = useState<PermissaoUsuario>("Aluno");
  const [acesso, setAcesso] = useState("");
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [origem, setOrigem] = useState(origens[0] ?? "Fixo");
  const [categoriaProfessor, setCategoriaProfessor] = useState(
    categorias[0] ?? "Crossfit",
  );

  const temAlunoOuProfessorNaTabela = usuarios.some(
    (u) => u.permissao === "Aluno" || u.permissao === "Professor",
  );
  const mostrarColunaOrigem =
    permissao === "Aluno" ||
    permissao === "Professor" ||
    temAlunoOuProfessorNaTabela;

  function preencherFormulario(usuario: Usuario) {
    setEditingId(usuario.id);
    setPermissao(usuario.permissao);
    setAcesso(usuario.acesso);
    setNome(usuario.nome);
    setEmail(usuario.email);
    setOrigem(usuario.origem ?? origens[0] ?? "Fixo");
    setCategoriaProfessor(
      usuario.categoriaProfessor ?? categorias[0] ?? "Crossfit",
    );
  }

  function handleLimpar() {
    setEditingId(null);
    setSelectedIds([]);
    setPermissao("Aluno");
    setAcesso("");
    setNome("");
    setEmail("");
    setOrigem(origens[0] ?? "Fixo");
    setCategoriaProfessor(categorias[0] ?? "Crossfit");
  }

  function handleToggleRow(usuario: Usuario, checked: boolean) {
    const nextSelected = checked
      ? Array.from(new Set([...selectedIds, usuario.id]))
      : selectedIds.filter((id) => id !== usuario.id);

    setSelectedIds(nextSelected);

    if (nextSelected.length === 1) {
      const unico = usuarios.find((u) => u.id === nextSelected[0]);
      if (unico) preencherFormulario(unico);
    } else {
      setEditingId(null);
    }
  }

  function handleToggleAll(checked: boolean) {
    if (checked) {
      setSelectedIds(usuarios.map((u) => u.id));
      setEditingId(null);
    } else {
      setSelectedIds([]);
      setEditingId(null);
    }
  }

  const allSelected =
    usuarios.length > 0 && selectedIds.length === usuarios.length;

  const columns = useMemo(
    () =>
      columnHelper.columns([
        columnHelper.display({
          id: "select",
          header: () => (
            <input
              type="checkbox"
              aria-label="Selecionar todos"
              checked={allSelected}
              onChange={(e) => handleToggleAll(e.target.checked)}
              className="h-4 w-4 cursor-pointer accent-[#7c4805]"
            />
          ),
          cell: ({ row }) => {
            const usuario = row.original;
            const isChecked = selectedIds.includes(usuario.id);

            return (
              <input
                type="checkbox"
                aria-label={`Selecionar ${usuario.nome}`}
                checked={isChecked}
                onChange={(e) => handleToggleRow(usuario, e.target.checked)}
                className="h-4 w-4 cursor-pointer accent-[#7c4805]"
              />
            );
          },
          enableHiding: false,
        }),

        columnHelper.accessor("permissao", {
          header: "Permissão",
          cell: (info) => info.getValue(),
        }),

        columnHelper.accessor("acesso", {
          header: "Acesso",
          cell: (info) => info.getValue(),
        }),

        columnHelper.accessor("nome", {
          header: ({ column }) => (
            <Button
              type="button"
              variant="ghost"
              className="h-auto justify-start p-0 text-xs hover:bg-transparent sm:text-sm"
              onClick={() =>
                column.toggleSorting(column.getIsSorted() === "asc")
              }
            >
              Nome
              <ArrowUpDown className="ml-1.5 h-3.5 w-3.5 sm:ml-2 sm:h-4 sm:w-4" />
            </Button>
          ),
          sortFn: "alphanumeric",
        }),

        columnHelper.accessor("email", {
          header: ({ column }) => (
            <Button
              type="button"
              variant="ghost"
              className="h-auto justify-start p-0 text-xs hover:bg-transparent sm:text-sm"
              onClick={() =>
                column.toggleSorting(column.getIsSorted() === "asc")
              }
            >
              Email
              <ArrowUpDown className="ml-1.5 h-3.5 w-3.5 sm:ml-2 sm:h-4 sm:w-4" />
            </Button>
          ),
          filterFn: "includesString",
          sortFn: "alphanumeric",
        }),

        columnHelper.display({
          id: "origem",
          header: "Origem",
          enableHiding: true,
          cell: ({ row }) => {
            const usuario = row.original;
            if (usuario.permissao === "Aluno") {
              return usuario.origem ?? "-";
            }
            if (usuario.permissao === "Professor") {
              return usuario.categoriaProfessor ?? "-";
            }
            return "-";
          },
        }),

        columnHelper.display({
          id: "actions",
          header: "Ações",
          enableHiding: true,
          cell: ({ row }) => {
            const usuario = row.original;

            return (
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button
                      type="button"
                      variant="ghost"
                      className="h-7 w-7 p-0 sm:h-8 sm:w-8"
                    >
                      <span className="sr-only">Abrir menu</span>
                      <MoreHorizontal className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    </Button>
                  }
                />

                <DropdownMenuContent
                  align="end"
                  className="z-[60] p-1 text-xs sm:p-1.5 sm:text-sm"
                >
                  <DropdownMenuGroup>
                    <DropdownMenuLabel className="px-2 py-1 text-xs sm:text-sm">
                      Ações
                    </DropdownMenuLabel>

                    <DropdownMenuItem
                      className="px-2 py-1.5 text-xs sm:text-sm"
                      onClick={() => copiarTexto(usuario.acesso)}
                    >
                      Copiar acesso
                    </DropdownMenuItem>

                    <DropdownMenuItem
                      className="px-2 py-1.5 text-xs sm:text-sm"
                      onClick={() => copiarTexto(usuario.email)}
                    >
                      Copiar email
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            );
          },
        }),
      ]),
    [allSelected, selectedIds, usuarios],
  );

  const table = useTable({
    features,
    columns,
    data: usuarios,
    initialState: {
      pagination: {
        pageIndex: 0,
        pageSize: 5,
      },
    },
  });

  useEffect(() => {
    table.setColumnVisibility((prev) => ({
      ...prev,
      origem: mostrarColunaOrigem,
    }));
  }, [mostrarColunaOrigem, table]);

  const emailColumn = table.getColumn("email");
  const visibleRows = table.getRowModel().rows;
  const filteredCount = table.getFilteredRowModel().rows.length;
  const pageIndex = table.store.state.pagination?.pageIndex ?? 0;
  const pageCount = Math.max(1, table.getPageCount());

  async function carregarDados() {
    if (loaded || loading) return;

    setLoading(true);
    try {
      const result = await getUsuarios();
      setUsuarios(result);
      setLoaded(true);
    } catch (error) {
      console.error("Erro ao carregar usuários:", error);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const payload: Omit<Usuario, "id"> = {
      permissao,
      acesso,
      nome,
      email,
      ...(permissao === "Aluno" ? { origem } : {}),
      ...(permissao === "Professor" ? { categoriaProfessor } : {}),
    };

    if (onSave) {
      onSave(payload, editingId);
    } else if (editingId) {
      setUsuarios((prev) =>
        prev.map((u) =>
          u.id === editingId ? { ...payload, id: editingId } : u,
        ),
      );
    } else {
      setUsuarios((prev) => [...prev, { ...payload, id: String(Date.now()) }]);
    }

    handleLimpar();
  }

  function handleExcluir() {
    if (selectedIds.length === 0) return;

    if (onDelete) {
      onDelete(selectedIds);
    } else {
      setUsuarios((prev) => prev.filter((u) => !selectedIds.includes(u.id)));
    }

    handleLimpar();
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger render={children} onClick={carregarDados} />

      <AlertDialogContent
        className={
          "z-[50] flex flex-col min-h-[40vh] justify-between max-w-[92vw] sm:max-w-[85vw] max-h-[92dvh] overflow-y-auto bg-[var(--background-page)] shadow-lg shadow-[#7c4805] border border-[#7c4805]"
        }
      >
        <AlertDialogHeader className="flex flex-col p-4 sm:p-6 md:p-10 pb-4 sm:pb-6 gap-3 sm:gap-4">
          <div className="flex justify-between items-start gap-2">
            <div className="flex flex-col min-w-0">
              <AlertDialogTitle className="text-left text-sm sm:text-base md:text-lg">
                {titleLegend ?? "Novo usuário"}
              </AlertDialogTitle>

              <AlertDialogDescription className="text-left text-xs sm:text-sm mb-3 sm:mb-6 max-w-full max-[900px]:max-w-full md:max-w-[60%]">
                Gerencie os usuários e permissões. As origens dos alunos e
                categorias são configuradas em{" "}
                <a
                  href={pathUrl ?? "/dashboard/adm/categoria"}
                  className="font-bold"
                >
                  Categoria e Origem
                </a>
                .
              </AlertDialogDescription>
            </div>

            <div className="shrink-0">
              <AlertDialogCancel className="button-horario-dashboard w-8! h-8! sm:w-10! sm:h-10! text-xs sm:text-sm hover:bg-[var(--bg-button-dark)]! hover:border-[var(--bg-button-dark)]! hover:text-white! bg-[var(--background-page)]!">
                X
              </AlertDialogCancel>
            </div>
          </div>

          <main className="flex flex-col gap-6 sm:gap-10 md:gap-12">
            <div className="flex flex-row max-[900px]:flex-col gap-6 sm:gap-8 md:gap-12 w-full">
              <div className="flex flex-col gap-8 sm:gap-16 w-[40%] max-[900px]:w-full">
                <form
                  id="novo-usuario-form"
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-3 sm:gap-4 w-full"
                >
                  <FieldGroup className="gap-3 sm:gap-5 w-full">
                    <FieldSet>
                      <FieldGroup className="gap-3 sm:gap-5">
                        <Field className="gap-1.5 sm:gap-2">
                          <FieldLabel
                            htmlFor="permissao-usuario"
                            className="text-xs sm:text-sm"
                          >
                            Permissão
                          </FieldLabel>
                          <NativeSelect
                            id="permissao-usuario"
                            value={permissao}
                            onChange={(e) =>
                              setPermissao(e.target.value as PermissaoUsuario)
                            }
                            className="w-full h-8 sm:h-9 px-2.5 sm:px-3 text-xs sm:text-sm"
                          >
                            <NativeSelectOption value="Aluno">
                              Aluno
                            </NativeSelectOption>
                            <NativeSelectOption value="Professor">
                              Professor
                            </NativeSelectOption>
                            <NativeSelectOption value="Adm">
                              Adm
                            </NativeSelectOption>
                          </NativeSelect>
                        </Field>

                        <Field className="gap-1.5 sm:gap-2">
                          <FieldLabel
                            htmlFor="acesso-usuario"
                            className="text-xs sm:text-sm"
                          >
                            Acesso
                          </FieldLabel>
                          <Input
                            id="acesso-usuario"
                            value={acesso}
                            onChange={(e) => setAcesso(e.target.value)}
                            placeholder="Número do acesso"
                            className="h-8 sm:h-9 px-2.5 sm:px-3 text-xs sm:text-sm"
                          />
                        </Field>

                        <Field className="gap-1.5 sm:gap-2">
                          <FieldLabel
                            htmlFor="nome-usuario"
                            className="text-xs sm:text-sm"
                          >
                            Nome
                          </FieldLabel>
                          <Input
                            id="nome-usuario"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                            placeholder="Digite o nome"
                            className="h-8 sm:h-9 px-2.5 sm:px-3 text-xs sm:text-sm"
                          />
                        </Field>

                        <Field className="gap-1.5 sm:gap-2">
                          <FieldLabel
                            htmlFor="email-usuario"
                            className="text-xs sm:text-sm"
                          >
                            Email
                          </FieldLabel>
                          <Input
                            id="email-usuario"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Digite o email"
                            className="h-8 sm:h-9 px-2.5 sm:px-3 text-xs sm:text-sm"
                          />
                        </Field>

                        {permissao === "Aluno" && (
                          <Field className="gap-1.5 sm:gap-2">
                            <FieldLabel
                              htmlFor="origem-usuario"
                              className="text-xs sm:text-sm"
                            >
                              Origem
                            </FieldLabel>
                            <NativeSelect
                              id="origem-usuario"
                              value={origem}
                              onChange={(e) => setOrigem(e.target.value)}
                              className="w-full h-8 sm:h-9 px-2.5 sm:px-3 text-xs sm:text-sm"
                            >
                              {origens.map((item) => (
                                <NativeSelectOption key={item} value={item}>
                                  {item}
                                </NativeSelectOption>
                              ))}
                            </NativeSelect>
                          </Field>
                        )}

                        {permissao === "Professor" && (
                          <Field className="gap-1.5 sm:gap-2">
                            <FieldLabel
                              htmlFor="categoria-professor"
                              className="text-xs sm:text-sm"
                            >
                              Tipo de aula
                            </FieldLabel>
                            <NativeSelect
                              id="categoria-professor"
                              value={categoriaProfessor}
                              onChange={(e) =>
                                setCategoriaProfessor(e.target.value)
                              }
                              className="w-full h-8 sm:h-9 px-2.5 sm:px-3 text-xs sm:text-sm"
                            >
                              {categorias.map((item) => (
                                <NativeSelectOption key={item} value={item}>
                                  {item}
                                </NativeSelectOption>
                              ))}
                            </NativeSelect>
                          </Field>
                        )}
                      </FieldGroup>
                    </FieldSet>
                  </FieldGroup>
                </form>

                <div className="flex flex-col sm:flex-row max-[900px]:flex-col gap-2.5 sm:gap-4">
                  <AlertDialogAction className="button-dia-dashboard-check max-[900px]:w-full! lg:w-auto! p-3">
                    {editingId ? "Salvar alterações" : "Salvar usuário"}
                  </AlertDialogAction>

                  <AlertDialogAction
                    type="button"
                    onClick={handleExcluir}
                    className="button-horario-dashboard max-[900px]:w-full! lg:w-auto! hover:font-semibold! p-3 hover:bg-[#f22416]! hover:border-[#f22416]! hover:text-white! bg-[var(--background-page)]!"
                  >
                    Excluir
                  </AlertDialogAction>

                  <AlertDialogCancel className="button-horario-dashboard max-[900px]:w-full! lg:w-auto! p-3 hover:bg-[var(--bg-button-dark)]! hover:border-[var(--bg-button-dark)]! hover:text-white! bg-[var(--background-page)]!">
                    Cancelar
                  </AlertDialogCancel>
                </div>
              </div>

              <div className="container w-[50%] max-[900px]:w-full min-w-0">
                {loading ? (
                  <p className="text-xs sm:text-sm">Carregando...</p>
                ) : (
                  <div className="w-full">
                    <div className="flex items-center justify-between gap-2 py-2.5 sm:py-4">
                      <Input
                        placeholder="Filtrar emails..."
                        value={(emailColumn?.getFilterValue() as string) ?? ""}
                        onChange={(event) =>
                          emailColumn?.setFilterValue(event.target.value)
                        }
                        className="h-8 max-w-sm px-2.5 text-xs sm:h-9 sm:px-3 sm:text-sm"
                      />

                      <DropdownMenu>
                        <DropdownMenuTrigger
                          render={
                            <Button
                              type="button"
                              variant="outline"
                              className="ml-auto h-8 px-2.5 text-xs sm:h-9 sm:px-3 sm:text-sm"
                            >
                              Colunas
                              <ChevronDown className="ml-1.5 h-3.5 w-3.5 sm:ml-2 sm:h-4 sm:w-4" />
                            </Button>
                          }
                        />

                        <DropdownMenuContent
                          align="end"
                          className="z-[60] p-1 text-xs sm:p-1.5 sm:text-sm"
                        >
                          <DropdownMenuGroup>
                            {table
                              .getAllColumns()
                              .filter((column) => column.getCanHide())
                              .map((column) => (
                                <DropdownMenuCheckboxItem
                                  key={column.id}
                                  checked={column.getIsVisible()}
                                  onCheckedChange={(value) =>
                                    column.toggleVisibility(Boolean(value))
                                  }
                                  className="px-2 py-1.5 text-xs capitalize sm:text-sm"
                                >
                                  {column.id}
                                </DropdownMenuCheckboxItem>
                              ))}
                          </DropdownMenuGroup>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>

                    <div className="overflow-hidden rounded-md border">
                      <Table>
                        <TableHeader>
                          {table.getHeaderGroups().map((headerGroup) => (
                            <TableRow key={headerGroup.id}>
                              {headerGroup.headers.map((header) => (
                                <TableHead
                                  key={header.id}
                                  className="px-2.5 py-2 text-left text-xs sm:px-4 sm:py-2.5 sm:text-sm"
                                >
                                  {header.isPlaceholder ? null : (
                                    <table.FlexRender header={header} />
                                  )}
                                </TableHead>
                              ))}
                            </TableRow>
                          ))}
                        </TableHeader>

                        <TableBody>
                          {visibleRows.length > 0 ? (
                            visibleRows.map((row) => {
                              const isChecked = selectedIds.includes(
                                row.original.id,
                              );

                              return (
                                <TableRow
                                  key={row.id}
                                  data-state={
                                    isChecked ? "selected" : undefined
                                  }
                                  className={
                                    isChecked ? "bg-muted/50" : undefined
                                  }
                                >
                                  {row.getVisibleCells().map((cell) => (
                                    <TableCell
                                      key={cell.id}
                                      className="px-2.5 py-1.5 text-left text-xs sm:px-4 sm:py-2 sm:text-sm"
                                    >
                                      <table.FlexRender cell={cell} />
                                    </TableCell>
                                  ))}
                                </TableRow>
                              );
                            })
                          ) : (
                            <TableRow>
                              <TableCell
                                colSpan={Math.max(
                                  1,
                                  table.getVisibleLeafColumns().length,
                                )}
                                className="h-20 px-2.5 py-2 text-left text-xs sm:h-24 sm:px-4 sm:text-sm"
                              >
                                Nenhum usuário encontrado.
                              </TableCell>
                            </TableRow>
                          )}
                        </TableBody>
                      </Table>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 py-2.5 sm:gap-4 sm:py-4">
                      <p className="text-xs text-muted-foreground sm:text-sm">
                        {filteredCount} usuário(s) encontrado(s). Página{" "}
                        {pageIndex + 1} de {pageCount}.
                      </p>

                      <div className="flex gap-2">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          className="h-7 px-2.5 text-xs sm:h-8 sm:px-3 sm:text-sm"
                          onClick={() => table.previousPage()}
                          disabled={!table.getCanPreviousPage()}
                        >
                          Anterior
                        </Button>

                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          className="h-7 px-2.5 text-xs sm:h-8 sm:px-3 sm:text-sm"
                          onClick={() => table.nextPage()}
                          disabled={!table.getCanNextPage()}
                        >
                          Próximo
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </main>
        </AlertDialogHeader>
      </AlertDialogContent>
    </AlertDialog>
  );
}
