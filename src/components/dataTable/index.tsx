import { useState } from "react";
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TableSortLabel,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Tooltip,
  Pagination,
} from "@mui/material";
import Loader from "@/components/Loader";
import DeleteOutline from "@mui/icons-material/DeleteOutline";
import EditOutlined from "@mui/icons-material/EditOutlined";

export type Order = "asc" | "desc";

export interface Column<T> {
  id: keyof T | string;
  label: string;
  minWidth?: number;
  align?: "right" | "left" | "center";
  sortable?: boolean;
  render?: (row: T) => React.ReactNode;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  rows: T[];
  totalCount: number;
  loading?: boolean;
  page: number;
  rowsPerPage: number;
  orderBy?: string;
  order?: Order;
  onPageChange: (page: number) => void;
  onRowsPerPageChange: (rowsPerPage: number) => void;
  onSort?: (property: string, order: Order) => void;
  onRowClick?: (row: T) => void;
  onDeleteClick?: (row: T) => void; // show delete icon if provided
  onEditClick?: (row: T) => void; // show edit icon if provided
}

function DataTable<T extends { id?: number | string; name?: string }>({
  columns,
  rows,
  totalCount,
  loading = false,
  page,
  rowsPerPage,
  orderBy = "",
  order = "asc",
  onPageChange,
  onRowsPerPageChange,
  onSort,
  onRowClick,
  onDeleteClick,
  onEditClick,
}: DataTableProps<T>) {
  const [deleteRow, setDeleteRow] = useState<T | null>(null);

  const handleSort = (property: string) => {
    if (!onSort) return;
    const isAsc = orderBy === property && order === "asc";
    const newOrder: Order = isAsc ? "desc" : "asc";
    onSort(property, newOrder);
  };

  const hasActions = !!onDeleteClick || !!onEditClick;
  const totalColumns = columns.length + (hasActions ? 1 : 0);

  return (
    <Box
      sx={{
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <TableContainer
        sx={{
          flex: 1,
          overflow: "auto",
          backgroundColor: "#fff",
          border: "1px solid #F0F0F0",
          borderRadius: "12px 12px 0px 0px",
          boxShadow: "0px 2px 12px rgba(0,0,0,0.03)",

          "&::-webkit-scrollbar": {
            width: 6,
            height: 6,
          },

          "&::-webkit-scrollbar-thumb": {
            background: "#D9D9D9",
            borderRadius: 10,
          },
        }}
      >
        <Table
          stickyHeader
          sx={{
            minWidth: "100%",
            borderCollapse: "separate",
            borderSpacing: 0,
          }}
        >
          <TableHead>
            <TableRow>
              {columns.map((column) => (
                <TableCell
                  key={column.id as string}
                  align={column.align}
                  sx={{
                    fontWeight: 600,
                    backgroundColor: "#fafafa",
                    color: "#6B7280",
                  }}
                >
                  {column.sortable ? (
                    <TableSortLabel
                      active={orderBy === column.id}
                      direction={orderBy === column.id ? order : "asc"}
                      onClick={() => handleSort(column.id as string)}
                    >
                      {column.label.toUpperCase()}
                    </TableSortLabel>
                  ) : (
                    column.label.toUpperCase()
                  )}
                </TableCell>
              ))}
              {hasActions && (
                <TableCell
                  align="center"
                  sx={{
                    fontWeight: 600,
                    backgroundColor: "#fafafa",
                    color: "#6B7280",
                  }}
                >
                  ACTIONS
                </TableCell>
              )}
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell
                  colSpan={totalColumns}
                  sx={{ p: 0, borderBottom: "none" }}
                >
                  <Box
                    sx={{
                      height: "calc(100vh - 380px)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Loader />
                  </Box>
                </TableCell>
              </TableRow>
            ) : rows.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={totalColumns}
                  sx={{ p: 0, borderBottom: "none" }}
                >
                  <Box
                    sx={{
                      height: "calc(100vh - 380px)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Typography variant="body2" color="text.secondary">
                      No records found
                    </Typography>
                  </Box>
                </TableCell>
              </TableRow>
            ) : (
              rows.map((row, index) => (
                <TableRow
                  hover
                  key={(row.id ?? index) as string}
                  sx={{
                    cursor: onRowClick ? "pointer" : "default",
                    "&:hover": { backgroundColor: "#fff5f5" },
                    "&:last-child td, &:last-child th": { borderBottom: 0 },
                  }}
                  onClick={() => onRowClick?.(row)}
                >
                  {columns.map((column) => (
                    <TableCell key={column.id as string} align={column.align}>
                      {column.render
                        ? column.render(row)
                        : (row[column.id as keyof T] as React.ReactNode)}
                    </TableCell>
                  ))}
                  {hasActions && (
                    <TableCell
                      align="center"
                      sx={{ display: "flex", justifyContent: "center", gap: 1 }}
                    >
                      {onEditClick && (
                        <Tooltip title="Edit">
                          <Box
                            sx={{
                              border: "1px solid #CFCFCF",
                              p: 0.25,
                              borderRadius: "12px",
                            }}
                          >
                            {" "}
                            <IconButton
                              size="small"
                              onClick={(e) => {
                                e.stopPropagation();
                                onEditClick(row);
                              }}
                              disableRipple
                              sx={{
                                color: "#737373",
                              }}
                            >
                              <EditOutlined fontSize="medium" />
                            </IconButton>
                          </Box>
                        </Tooltip>
                      )}
                      {onDeleteClick && (
                        <Tooltip title="Delete">
                          <Box
                            sx={{
                              border: "1px solid #F5C1C1",
                              p: 0.25,
                              borderRadius: "12px",
                            }}
                          >
                            <IconButton
                              size="small"
                              onClick={(e) => {
                                e.stopPropagation();
                                setDeleteRow(row);
                              }}
                              disableRipple
                              sx={{
                                color: "primary.main",
                              }}
                            >
                              <DeleteOutline fontSize="medium" />
                            </IconButton>
                          </Box>
                        </Tooltip>
                      )}
                    </TableCell>
                  )}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
      <Box
        display="flex"
        alignItems="center"
        justifyContent="space-between"
        px={2}
        py={1}
        border="1px solid #F0F0F0"
        borderTop="none"
        borderRadius="0 0 12px 12px"
        bgcolor="#fff"
      >
        <Typography fontSize={14} color="#737373">
          Showing {page * rowsPerPage + 1} to{" "}
          {Math.min((page + 1) * rowsPerPage, totalCount)} of {totalCount}{" "}
          Results
        </Typography>
        <Box display="flex" alignItems="center" gap={2}>
          <TablePagination
            component="div"
            count={totalCount}
            page={page}
            rowsPerPage={rowsPerPage}
            onPageChange={(_, newPage) => onPageChange(newPage)}
            onRowsPerPageChange={(e) =>
              onRowsPerPageChange(parseInt(e.target.value, 10))
            }
            rowsPerPageOptions={[5, 10, 25, 50]}
            labelDisplayedRows={() => ""}
            sx={{
              border: "none",
              "& .MuiToolbar-root": {
                minHeight: 32,
                p: 0,
              },
              "& .MuiTablePagination-displayedRows": {
                display: "none",
              },
              "& .MuiTablePagination-actions": {
                display: "none",
              },
            }}
          />
          <Pagination
            count={Math.ceil(totalCount / rowsPerPage)}
            page={page + 1}
            onChange={(_, value) => onPageChange(value - 1)}
            size="small"
            color="primary"
          />
        </Box>
      </Box>
      <Dialog open={!!deleteRow} onClose={() => setDeleteRow(null)}>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <Typography variant="body2">
            Are you sure you want to delete{" "}
            <strong>{deleteRow?.name ?? "this record"}</strong>?
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteRow(null)}>Cancel</Button>
          <Button
            color="error"
            onClick={() => {
              if (deleteRow) onDeleteClick?.(deleteRow);
              setDeleteRow(null);
            }}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default DataTable;
