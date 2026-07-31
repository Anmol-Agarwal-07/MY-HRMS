import { useState } from "react";
import { useQuery, type UseQueryResult } from "@tanstack/react-query";

export type Order = "asc" | "desc";

export interface FetchParams {
  page: number;
  rowsPerPage: number;
  orderBy?: string;
  order?: Order;
  query?: string;
  filters?: Record<string, string | number | boolean | undefined>;
}

export interface FetchResult<T> {
  data: T[];
  total: number;
}

interface UsePaginatedTableReturn<T> {
  rows: T[];
  totalCount: number;
  loading: boolean;
  isFetching: boolean;
  error: unknown;

  page: number;
  rowsPerPage: number;
  orderBy: string;
  order: Order;

  setPage: (page: number) => void;
  setRowsPerPage: (rowsPerPage: number) => void;
  setOrderBy: (orderBy: string) => void;
  setOrder: (order: Order) => void;

  refetch: UseQueryResult["refetch"];
}

function usePaginatedTable<T>(
  queryKeyBase: string,
  fetcher: (params: FetchParams) => Promise<FetchResult<T>>,
  search: string,
): UsePaginatedTableReturn<T> {
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const [orderBy, setOrderBy] = useState<string>("");
  const [order, setOrder] = useState<Order>("asc");

  const query = useQuery({
    queryKey: [
      queryKeyBase,
      {
        page,
        rowsPerPage,
        orderBy,
        order,
        query: search,
      },
    ],
    queryFn: () =>
      fetcher({
        page,
        rowsPerPage,
        orderBy,
        order,
        query: search,
      }),
    placeholderData: (previousData) => previousData,
  });

  return {
    rows: query.data?.data ?? [],
    totalCount: query.data?.total ?? 0,
    loading: query.isLoading,
    isFetching: query.isFetching,
    error: query.error,
    page,
    rowsPerPage,
    orderBy,
    order,
    setPage,
    setRowsPerPage,
    setOrderBy,
    setOrder,
    refetch: query.refetch,
  };
}

export default usePaginatedTable;
