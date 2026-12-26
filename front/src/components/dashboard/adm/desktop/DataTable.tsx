import * as React from "react";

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

import { Input } from "@components/ui/input";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@components/ui/table";

import { ArrowUpDown, ChevronDown, MoreHorizontal } from "lucide-react";

export type Payment = {
  acesso: string;
  nome: string;
  email: string;
};

export const features = tableFeatures({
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

const columnHelper = createColumnHelper<typeof features, Payment>();

async function copiarTexto(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch (error) {
    console.error("Erro ao copiar:", error);
  }
}

export const columns = columnHelper.columns([
  columnHelper.accessor("acesso", {
    header: "acesso",
    cell: (info) => info.getValue(),
  }),

  columnHelper.accessor("nome", {
    header: ({ column }) => (
      <Button
        type="button"
        variant="ghost"
        className="h-auto justify-start p-0 text-xs hover:bg-transparent sm:text-sm"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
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
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Email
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
      const payment = row.original;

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
                onClick={() => copiarTexto(payment.acesso)}
              >
                Copiar acesso
              </DropdownMenuItem>

              <DropdownMenuItem
                className="px-2 py-1.5 text-xs sm:text-sm"
                onClick={() => copiarTexto(payment.email)}
              >
                Copiar email
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  }),
]);

interface DataTableProps {
  data: Payment[];
}

export function DataTable({ data }: DataTableProps) {
  const table = useTable({
    features,
    columns,
    data,
    initialState: {
      pagination: {
        pageIndex: 0,
        pageSize: 5,
      },
    },
  });

  const emailColumn = table.getColumn("email");
  const visibleRows = table.getRowModel().rows;
  const filteredCount = table.getFilteredRowModel().rows.length;
  const pageIndex = table.store.state.pagination?.pageIndex ?? 0;
  const pageCount = Math.max(1, table.getPageCount());

  return (
    <div className="w-full">
      <div className="flex items-center justify-between gap-2 py-2.5 sm:py-4">
        <Input
          placeholder="Filtrar emails..."
          value={(emailColumn?.getFilterValue() as string) ?? ""}
          onChange={(event) => emailColumn?.setFilterValue(event.target.value)}
          className="h-8 max-w-sm px-2.5 text-xs sm:h-9 sm:px-3 sm:text-sm"
        />

        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                type="button"
                variant="outline"
                className="ml-auto h-8 px-2.5 text-xs sm:h-9 sm:px-3 sm:text-sm md:text-xs lg:text-sm"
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
              visibleRows.map((row) => (
                <TableRow key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                      className="px-2.5 py-1.5 text-left text-xs sm:px-4 sm:py-2 sm:text-sm md:text-xs"
                    >
                      <table.FlexRender cell={cell} />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={Math.max(1, table.getVisibleLeafColumns().length)}
                  className="h-20 px-2.5 py-2 text-left text-xs sm:h-24 sm:px-4 sm:text-sm"
                >
                  Nenhum aluno encontrado.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex flex-wrap items-center w-full justify-between gap-2 py-2.5 sm:gap-4 sm:py-4">
        <p className="text-xs text-left text-muted-foreground sm:text-sm md:text-xs">
          {filteredCount} aluno(s) encontrado(s). <br /> Página {pageIndex + 1}{" "}
          de {pageCount}.
        </p>

        <div className="flex gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="h-7 px-2.5 text-xs sm:h-8 sm:px-3 sm:text-sm md:text-xs lg:text-sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            Anterior
          </Button>

          <Button
            type="button"
            variant="outline"
            size="sm"
            className="h-7 px-2.5 text-xs sm:h-8 sm:px-3 sm:text-sm md:text-xs lg:text-sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            Próximo
          </Button>
        </div>
      </div>
    </div>
  );
}
