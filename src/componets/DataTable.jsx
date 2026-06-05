import React, { useState } from "react"
import { ArrowUp  , ArrowDown} from 'lucide-react';


import {
    flexRender,
    getCoreRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    getFilteredRowModel,
    useReactTable,
} from "@tanstack/react-table"

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"

import { Checkbox } from "@/components/ui/checkbox"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { FormateDate } from "@/utils/FormateDate";

const DataTable = ({ columns, data, enable_pagination = false,  page_size = 5, isCheckBox=false, maxHeightTable = '100%'}) => {

    /* SORTING */
    const [sorting, set_sorting] = useState([])

    /* FILTER */
    const [column_filters, set_column_filters] = useState([])

    /* ROW SELECTION */
    const [row_selection, set_row_selection] = useState({})

    /* CHECKBOX COLUMN */
    const selection_column = {
        id: "select",
        size: 50,

        header: ({ table }) => (
            <div className="flex items-center justify-center">
                <Checkbox
                    checked={table.getIsAllPageRowsSelected()}
                    onCheckedChange={(value) =>
                        table.toggleAllPageRowsSelected(!!value)
                    }
                    aria-label="Select all"
                />
            </div>
        ),

        cell: ({ row }) => (
            <div className="flex items-center justify-center">
                <Checkbox
                    checked={row.getIsSelected()}
                    onCheckedChange={(value) =>
                        row.toggleSelected(!!value)
                    }
                    aria-label="Select row"
                />
            </div>
        ),

        enableSorting: false,
        enableHiding: false,
    }

    const table = useReactTable({
        data,

        /* ADD CHECKBOX COLUMN */
        columns:  isCheckBox ? [selection_column, ...columns] : [...columns],

        state: {
            sorting,
            columnFilters: column_filters,
            rowSelection: row_selection,
        },

        onSortingChange: set_sorting,
        onColumnFiltersChange: set_column_filters,

        /* ROW SELECTION */
        onRowSelectionChange: set_row_selection,

        enableRowSelection: true,

        getCoreRowModel: getCoreRowModel(),

        getSortedRowModel: getSortedRowModel(),

        getFilteredRowModel: getFilteredRowModel(),

        ...(enable_pagination && {
            getPaginationRowModel: getPaginationRowModel(),
        }),

        ...(enable_pagination && {
            initialState: {
                pagination: {
                    pageSize: page_size,
                },
            },
        }),
    })

    return (
     
        <>
            {/* <div className="flex items-center justify-between gap-4">

                <Input
                    placeholder="Search name..."
                    value={table.getColumn("name")?.getFilterValue() ?? ""}
                    onChange={(event) =>
                        table
                            .getColumn("name")
                            ?.setFilterValue(event.target.value)
                    }
                    className="max-w-sm bg-background"
                />

                
                <div className="text-sm text-muted-foreground">
                    {table.getFilteredSelectedRowModel().rows.length}
                    {" "}row(s) selected
                </div>

            </div>}

            {/* TABLE WRAPPER */}
         

                <Table className="table-fixed w-full "  maxHeightTable={maxHeightTable}>

                    {/* HEADER */}
                    <TableHeader className="bg-muted">

                        {table.getHeaderGroups().map((header_group) => (

                            <TableRow
                                key={header_group.id}
                                className="hover:bg-transparent"
                            >

                                {header_group.headers.map((header) => (

                                    <TableHead
                                        key={header.id}
                                        className={` h-9 px-2 text-sm font-semibold  ${header.column.id === "select" ? "w-12.5" : ""}`}
                                        style={{
                                            width: header.column.getSize(),
                                        }}>

                                        {header.isPlaceholder ? null : (

                                            header.column.id === "select" ? (

                                                flexRender(
                                                    header.column.columnDef.header,
                                                    header.getContext()
                                                )

                                            ) : (

                                                <Button
                                                    variant="ghost"
                                                    onClick={header.column.getToggleSortingHandler()}
                                                    className="flex items-center gap-2 px-0 hover:bg-transparent"
                                                >

                                                    {flexRender(
                                                        header.column.columnDef.header,
                                                        header.getContext()
                                                    )}

                                                    {{
                                                        asc: <ArrowUp size={28} strokeWidth={2} />,
                                                        desc: <ArrowDown size={28} strokeWidth={2} />,
                                                    }[header.column.getIsSorted()] ?? null}

                                                </Button>

                                            )

                                        )}

                                    </TableHead>

                                ))}

                            </TableRow>

                        ))}

                    </TableHeader>

                    {/* BODY */}
                    <TableBody>

                        {table.getRowModel().rows?.length ? (

                            table.getRowModel().rows.map((row) => (

                                <TableRow
                                    key={row.id}
                                    data-state={row.getIsSelected() && "selected"}
                                    className="transition-colors hover:bg-muted/40 data-[state=selected]:bg-muted
                                    "
                                >

                                    {row.getVisibleCells().map((cell) => (

                                        <TableCell
                                            key={cell.id}
                                            className="px-2 py-2 text-sm    "
                                        >

                                            {flexRender(
                                                cell.column.columnDef.cell,
                                                cell.getContext(),
                                               
                                            )}

                                        </TableCell>

                                    ))}

                                </TableRow>

                            ))

                        ) : (

                            <TableRow>

                                <TableCell
                                    colSpan={columns.length + 1}
                                    className="h-32 text-center text-muted-foreground"
                                >
                                    No results found.
                                </TableCell>

                            </TableRow>

                        )}

                    </TableBody>

                </Table>

           

            {/* PAGINATION */}
            {enable_pagination && (
                 <div className="flex items-center justify-between px-4 py-2 bg-border/75 border-x border-b
        border-border">

                {/* PAGE INFO */}
                <div className="text-sm text-muted-foreground">
                    Page{" "}
                    <span className="font-medium text-foreground">
                        {table.getState().pagination.pageIndex + 1}
                    </span>
                    {" "}of{" "}
                    <span className="font-medium text-foreground">
                        {table.getPageCount()}
                    </span>
                </div>

                {/* BUTTONS */}
                <div className="flex items-center gap-2">

                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => table.previousPage()}
                        disabled={!table.getCanPreviousPage()}
                    >
                        Previous
                    </Button>

                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => table.nextPage()}
                        disabled={!table.getCanNextPage()}
                    >
                        Next
                    </Button>

                </div>

            </div>
            )}
           
    </>
       
    )
}

export default DataTable