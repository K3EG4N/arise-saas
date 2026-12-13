import { Button, ConfigProvider, Flex } from "antd";
import { useEffect, useRef, useState } from "react";
import { CustomSearch } from "./CustomSearch";
import { DataTable } from "./DataTable";
import { PaginationFooter } from "./PaginationFooter";
import { resolveIcon } from "@/icons/resolveIcon";
import { TableButton } from "./table/TableButtons";
import { FilterToggleButton } from "./filters/FilterToggleButton";
import { FilterBar } from "./filters/FilterBar";
import { countActiveFilters } from "@/interfaces/ui/IFilters";
import type { ICustomTable } from "@/interfaces/ui/ICustomTable";

const SEARCH_DELAY_MS = 400;
const PAGE_SIZE_OPTIONS = [15, 25, 50];

export const CustomTable = <T,>({
  data,
  columns,
  loading,
  buttons,
  enableSearch,
  filters,
  customizable,
  pagination,
  onPaginationChange,
  meta,
  rowKey,
  placeholder,
  emptyText,
}: ICustomTable<T>) => {
  const [showFilters, setShowFilters] = useState(false);

  const activeFilters = filters ? countActiveFilters(filters.values) : 0;

  const handlePageChange = (page: number, pageSize?: number) => {
    onPaginationChange?.((prev) => ({
      ...prev,
      page: (page - 1) * (pageSize ?? prev.pageSize),
      pageSize: pageSize ?? prev.pageSize,
    }));
  };

  const handleShowSizeChange = (_: number, pageSize: number) => {
    onPaginationChange?.((prev) => ({ ...prev, page: 0, pageSize: pageSize }));
  };

  const searchTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(searchTimer.current), []);

  const handleSearch = (v?: string) => {
    clearTimeout(searchTimer.current);
    searchTimer.current = setTimeout(() => {
      onPaginationChange?.((prev) => ({ ...prev, page: 0, search: v ?? "" }));
    }, SEARCH_DELAY_MS);
  };

  const tablePagination = {
    current: meta?.page ?? 1,
    pageSize: meta?.pageSize ?? pagination?.pageSize ?? 10,
    total: meta?.total ?? 0,
  };

  return (
    <Flex vertical gap={8} className="h-full min-h-0 w-full">
      <Flex justify="space-between" className="shrink-0">
        <Flex gap={8}>
          {buttons?.map((button, index) => (
            <TableButton key={button.label ?? index} button={button} />
          ))}
        </Flex>
        <Flex gap={8} align="center">
          {enableSearch && (
            <CustomSearch onSearch={handleSearch} placeholder={placeholder} />
          )}
          {filters && (
            <FilterToggleButton
              open={showFilters}
              activeCount={activeFilters}
              onToggle={() => setShowFilters((v) => !v)}
            />
          )}
          {customizable && (
            <Button icon={resolveIcon("slider")?.element}>Columnas</Button>
          )}
        </Flex>
      </Flex>

      {filters && <FilterBar {...filters} visible={showFilters} />}

      <div className="mt-1.5 flex min-h-0 flex-1 flex-col overflow-hidden rounded-lg border border-stone-200 bg-white">
        <ConfigProvider wave={{ disabled: true }}>
          <DataTable
            data={data ?? []}
            columns={columns}
            loading={loading}
            rowKey={rowKey}
            emptyText={emptyText}
          />
        </ConfigProvider>

        <PaginationFooter
          pagination={tablePagination}
          shownCount={meta?.count ?? 0}
          pageSizeOptions={PAGE_SIZE_OPTIONS}
          onChange={handlePageChange}
          onShowSizeChange={handleShowSizeChange}
        />
      </div>
    </Flex>
  );
};
