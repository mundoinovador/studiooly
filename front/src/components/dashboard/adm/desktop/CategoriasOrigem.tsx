import { useEffect, useMemo, useState, type ReactElement } from "react";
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

export type TipoEtiqueta = "Categoria de aula" | "Origem do aluno";

export type ItemCategoriaOrigem = {
  id: string;
  tipo: TipoEtiqueta;
  nome: string;
};

type CategoriasOrigemProps = {
  children?: ReactElement;
  pathUrl?: string;
  titleLegend?: string;
  initialItems?: ItemCategoriaOrigem[];
  onChange?: (items: ItemCategoriaOrigem[]) => void;
  onCancel?: () => void;
};

const ITENS_PADRAO: ItemCategoriaOrigem[] = [
  { id: "cat-1", tipo: "Categoria de aula", nome: "Crossfit" },
  { id: "cat-2", tipo: "Categoria de aula", nome: "Pilates" },
  { id: "ori-1", tipo: "Origem do aluno", nome: "Gympass" },
  { id: "ori-2", tipo: "Origem do aluno", nome: "Fixo" },
  { id: "ori-3", tipo: "Origem do aluno", nome: "TotalPass" },
  { id: "ori-4", tipo: "Origem do aluno", nome: "Avulso" },
];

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

const columnHelper = createColumnHelper<typeof features, ItemCategoriaOrigem>();

async function copiarTexto(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch (error) {
    console.error("Erro ao copiar:", error);
  }
}

export function CategoriasOrigem({
  children,
  pathUrl,
  titleLegend,
  initialItems = ITENS_PADRAO,
  onChange,
  onCancel,
}: CategoriasOrigemProps) {
  const [items, setItems] = useState<ItemCategoriaOrigem[]>(initialItems);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [tipo, setTipo] = useState<TipoEtiqueta>("Categoria de aula");
  const [nome, setNome] = useState("");

  function atualizarItems(next: ItemCategoriaOrigem[]) {
    setItems(next);
    onChange?.(next);
  }

  function preencherFormulario(item: ItemCategoriaOrigem) {
    setEditingId(item.id);
    setTipo(item.tipo);
    setNome(item.nome);
  }

  function handleLimpar() {
    setEditingId(null);
    setSelectedIds([]);
    setTipo("Categoria de aula");
    setNome("");
  }

  function handleAtualizarLinha(item: ItemCategoriaOrigem) {
    setSelectedIds([item.id]);
    preencherFormulario(item);
  }

  function handleDeletarLinha(itemId: string) {
    atualizarItems(items.filter((i) => i.id !== itemId));

    if (editingId === itemId) {
      setEditingId(null);
      setTipo("Categoria de aula");
      setNome("");
    }

    setSelectedIds((prev) => {
      const next = prev.filter((id) => id !== itemId);
      if (next.length === 1) {
        const unico = items.find((i) => i.id === next[0]);
        if (unico) preencherFormulario(unico);
      }
      return next;
    });
  }

  function handleToggleRow(item: ItemCategoriaOrigem, checked: boolean) {
    const nextSelected = checked
      ? Array.from(new Set([...selectedIds, item.id]))
      : selectedIds.filter((id) => id !== item.id);

    setSelectedIds(nextSelected);

    if (nextSelected.length === 1) {
      const unico = items.find((i) => i.id === nextSelected[0]);
      if (unico) preencherFormulario(unico);
    } else {
      setEditingId(null);
    }
  }

  function handleToggleAll(checked: boolean) {
    if (checked) {
      setSelectedIds(items.map((i) => i.id));
      setEditingId(null);
    } else {
      setSelectedIds([]);
      setEditingId(null);
    }
  }

  const allSelected = items.length > 0 && selectedIds.length === items.length;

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
            const item = row.original;
            const isChecked = selectedIds.includes(item.id);

            return (
              <input
                type="checkbox"
                aria-label={`Selecionar ${item.nome}`}
                checked={isChecked}
                onChange={(e) => handleToggleRow(item, e.target.checked)}
                className="h-4 w-4 cursor-pointer accent-[#7c4805]"
              />
            );
          },
          enableHiding: false,
        }),

        columnHelper.accessor("tipo", {
          header: "Tipo",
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
          filterFn: "includesString",
          sortFn: "alphanumeric",
        }),

        columnHelper.display({
          id: "actions",
          header: "Ações",
          enableHiding: true,
          cell: ({ row }) => {
            const item = row.original;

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
                      className="px-2 py-1.5 text-xs sm:text-sm cursor-pointer"
                      onClick={() => handleAtualizarLinha(item)}
                    >
                      Atualizar
                    </DropdownMenuItem>

                    <DropdownMenuItem
                      className="px-2 py-1.5 text-xs sm:text-sm cursor-pointer text-[#f22416] focus:text-[#f22416]"
                      onClick={() => handleDeletarLinha(item.id)}
                    >
                      Deletar
                    </DropdownMenuItem>

                    <DropdownMenuItem
                      className="px-2 py-1.5 text-xs sm:text-sm cursor-pointer"
                      onClick={() => copiarTexto(item.nome)}
                    >
                      Copiar nome
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            );
          },
        }),
      ]),
    [allSelected, selectedIds, items, editingId],
  );

  const table = useTable({
    features,
    columns,
    data: items,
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
      tipo: true,
      nome: true,
    }));
  }, [table]);

  const nomeColumn = table.getColumn("nome");
  const visibleRows = table.getRowModel().rows;
  const filteredCount = table.getFilteredRowModel().rows.length;
  const pageIndex = table.store.state.pagination?.pageIndex ?? 0;
  const pageCount = Math.max(1, table.getPageCount());

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const valorLimpo = nome.trim();
    if (!valorLimpo) return;

    if (editingId) {
      atualizarItems(
        items.map((item) =>
          item.id === editingId ? { ...item, tipo, nome: valorLimpo } : item,
        ),
      );
    } else {
      atualizarItems([
        ...items,
        { id: String(Date.now()), tipo, nome: valorLimpo },
      ]);
    }

    handleLimpar();
  }

  function handleExcluir() {
    if (selectedIds.length === 0) return;
    atualizarItems(items.filter((item) => !selectedIds.includes(item.id)));
    handleLimpar();
  }

  function handleCancelar() {
    handleLimpar();
    onCancel?.();
  }

  const conteudo = (
    <div className="flex flex-col px-2 sm:px-4 md:px-8 py-4 sm:py-6 gap-3 sm:gap-4 w-full bg-[var(--background-page)]">
      <div className="flex items-start justify-between gap-2 min-w-0">
        <div className="flex flex-col min-w-0">
          <h1 className="text-left font-bold text-sm sm:text-base md:text-lg lg:text-2xl">
            {titleLegend ?? "Categoria e Origem"}
          </h1>

          <p className="text-left text-[var(--text-desc)] text-xs sm:text-sm mb-3 sm:mb-6 max-w-full max-[900px]:max-w-full md:max-w-[65%]">
            Cadastre, edite ou remova etiquetas de categoria de aulas e origens
            de alunos antes de criar aulas ou usuários.
          </p>
        </div>

        {children && (
          <div className="shrink-0">
            <AlertDialogCancel className="button-horario-dashboard w-8! h-8! sm:w-10! sm:h-10! text-xs sm:text-sm hover:bg-[var(--bg-button-dark)]! hover:border-[var(--bg-button-dark)]! hover:text-white! bg-[var(--background-page)]!">
              X
            </AlertDialogCancel>
          </div>
        )}
      </div>

      <main className="flex flex-col gap-6 sm:gap-10 md:gap-12">
        <div className="flex flex-row max-[900px]:flex-col gap-6 sm:gap-8 md:gap-10 w-full">
          <div className="flex flex-col gap-8 sm:gap-14 w-[42%] max-[900px]:w-full">
            <form
              id="categoria-origem-form"
              onSubmit={handleSubmit}
              className="flex flex-col gap-3 sm:gap-4 w-full"
            >
              <FieldGroup className="gap-3 sm:gap-5 w-full">
                <FieldSet>
                  <FieldGroup className="gap-3 sm:gap-5">
                    <Field className="gap-1.5 sm:gap-2">
                      <FieldLabel
                        htmlFor="tipo-etiqueta"
                        className="text-xs sm:text-sm"
                      >
                        Tipo
                      </FieldLabel>
                      <NativeSelect
                        id="tipo-etiqueta"
                        value={tipo}
                        onChange={(e) =>
                          setTipo(e.target.value as TipoEtiqueta)
                        }
                        className="w-full h-8 sm:h-9 px-2.5 sm:px-3 text-xs sm:text-sm"
                      >
                        <NativeSelectOption value="Categoria de aula">
                          Categoria de aula
                        </NativeSelectOption>
                        <NativeSelectOption value="Origem do aluno">
                          Origem do aluno
                        </NativeSelectOption>
                      </NativeSelect>
                    </Field>

                    <Field className="gap-1.5 sm:gap-2">
                      <FieldLabel
                        htmlFor="nome-etiqueta"
                        className="text-xs sm:text-sm"
                      >
                        Nome
                      </FieldLabel>
                      <Input
                        id="nome-etiqueta"
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                        placeholder={
                          tipo === "Categoria de aula"
                            ? "Ex.: Crossfit, Pilates..."
                            : "Ex.: Gympass, Fixo..."
                        }
                        className="h-8 sm:h-9 px-2.5 sm:px-3 text-xs sm:text-sm"
                      />
                    </Field>
                  </FieldGroup>
                </FieldSet>
              </FieldGroup>
            </form>

            <div className="flex flex-col sm:flex-row max-[900px]:flex-col gap-2.5 sm:gap-4">
              <AlertDialogAction className="button-dia-dashboard-check max-[900px]:w-full! lg:w-auto! p-3">
                {editingId ? "Salvar alterações" : "Salvar"}
              </AlertDialogAction>

              <AlertDialogAction
                type="button"
                onClick={handleExcluir}
                className="button-horario-dashboard max-[900px]:w-full! lg:w-auto! hover:font-semibold! p-3 hover:bg-[#f22416]! hover:border-[#f22416]! hover:text-white! bg-[var(--background-page)]!"
              >
                Excluir
              </AlertDialogAction>

              <AlertDialogCancel
                onClick={handleCancelar}
                className="button-horario-dashboard max-[900px]:w-full! lg:w-auto! p-3 hover:bg-[var(--bg-button-dark)]! hover:border-[var(--bg-button-dark)]! hover:text-white! bg-[var(--background-page)]!"
              >
                Cancelar
              </AlertDialogCancel>
            </div>
          </div>

          <div className="w-[58%] max-[900px]:w-full min-w-0">
            <div className="w-full">
              <div className="flex items-center justify-between gap-2 py-2.5 sm:py-4">
                <Input
                  placeholder="Filtrar nomes..."
                  value={(nomeColumn?.getFilterValue() as string) ?? ""}
                  onChange={(event) =>
                    nomeColumn?.setFilterValue(event.target.value)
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
                        const isChecked = selectedIds.includes(row.original.id);

                        return (
                          <TableRow
                            key={row.id}
                            data-state={isChecked ? "selected" : undefined}
                            className={isChecked ? "bg-muted/50" : undefined}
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
                          Nenhum registro encontrado.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 py-2.5 sm:gap-4 sm:py-4">
                <p className="text-xs text-muted-foreground sm:text-sm">
                  {filteredCount} registro(s) encontrado(s). Página{" "}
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
          </div>
        </div>
      </main>
    </div>
  );

  if (!children) {
    return (
      <section className="w-full max-[500px]:w-full max-[500px]:max-w-none sm:max-w-[90vw] md:max-w-[85vw] my-4 sm:my-6 lg:my-10 lg:mb-20 min-h-[40vh] flex flex-col justify-between bg-[var(--background-page)]">
        {conteudo}
      </section>
    );
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger render={children} />
      <AlertDialogContent
        className={
          "z-[50] flex flex-col min-h-[40vh] justify-between max-w-[92vw] sm:max-w-[85vw] max-h-[92dvh] overflow-y-auto bg-[var(--background-page)] shadow-lg shadow-[#7c4805] border border-[#7c4805]"
        }
      >
        <AlertDialogHeader className="flex flex-col p-4 sm:p-6 md:p-10 pb-4 sm:pb-6 gap-3 sm:gap-4">
          <AlertDialogTitle className="sr-only">
            {titleLegend ?? "Categoria e Origem"}
          </AlertDialogTitle>
          <AlertDialogDescription className="sr-only">
            Gerenciamento de categorias de aulas e origens de alunos
          </AlertDialogDescription>
          {conteudo}
        </AlertDialogHeader>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export default CategoriasOrigem;
