import React, { useState, useMemo } from 'react';
import { useReactTable, getCoreRowModel, getFilteredRowModel, getPaginationRowModel, getSortedRowModel, flexRender, } from '@tanstack/react-table';
import { FiSearch, FiDownload, FiChevronUp, FiChevronDown, FiTrash2, FiCheck } from 'react-icons/fi';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Pagination from '../ui/Pagination';

// Advanced DataTable component using TanStack Table
// Props:
// - variant: 'default' | 'compact' | 'comfortable' | 'striped' | 'bordered' | 'modern' | 'minimal' | 'cards' | 'list' | 'grid'
// - data: array of objects
// - columns: TanStack table column definitions
// - enablePagination: boolean
// - enableSorting: boolean
// - enableFiltering: boolean
// - enableGlobalFilter: boolean
// - enableRowSelection: boolean
// - pageSize: number
// - color: color scheme
// - size: table size

const colorMap = {
  primary: {
    header: 'bg-primary-500 text-white dark:bg-primary-600',
    headerSoft: 'bg-primary-500/10 text-primary-700 dark:bg-primary-900/20 dark:text-primary-200 border-primary-500/50 dark:border-primary-700',
    row: 'hover:bg-primary-500/10 dark:hover:bg-primary-900/20',
    border: 'border-primary-500 dark:border-primary-700',
    striped: 'odd:bg-primary-500/20 dark:odd:bg-primary-900/10',
    selected: 'bg-primary-500/20 dark:bg-primary-900/30 border-primary-500/50 dark:border-primary-600'
  },
  secondary: {
    header: 'bg-slate-500 text-white dark:bg-slate-600',
    headerSoft: 'bg-slate-50 text-slate-700 dark:bg-slate-800/50 dark:text-slate-200 border-slate-200 dark:border-slate-700',
    row: 'hover:bg-slate-50 dark:hover:bg-slate-800/50',
    border: 'border-slate-200 dark:border-slate-700',
    striped: 'odd:bg-slate-25 dark:odd:bg-slate-800/30',
    selected: 'bg-slate-100 dark:bg-slate-800/50 border-slate-300 dark:border-slate-600'
  },
  success: {
    header: 'bg-emerald-500 text-white dark:bg-emerald-600',
    headerSoft: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-200 border-emerald-200 dark:border-emerald-700',
    row: 'hover:bg-emerald-50 dark:hover:bg-emerald-900/20',
    border: 'border-emerald-200 dark:border-emerald-700',
    striped: 'odd:bg-emerald-25 dark:odd:bg-emerald-900/10',
    selected: 'bg-emerald-100 dark:bg-emerald-900/30 border-emerald-300 dark:border-emerald-600'
  }
}

const sizeMap = {
  sm: {
    table: 'text-xs',
    padding: 'px-2 py-1',
    headerPadding: 'px-2 py-2'
  },
  md: {
    table: 'text-sm',
    padding: 'px-3 py-2',
    headerPadding: 'px-3 py-3'
  },
  lg: {
    table: 'text-base',
    padding: 'px-4 py-3',
    headerPadding: 'px-4 py-4'
  }
}

const DataTable = ({
  variant = 'default',
  data = [],
  columns = [],
  enablePagination = true,
  enableSorting = true,
  enableFiltering = false,
  enableGlobalFilter = true,
  enableRowSelection = false,
  pageSize = 10,
  color = 'primary',
  size = 'md',
  title,
  description,
  actions,
  onRowClick,
  className = '',
  ...rest
}) => {
  const [sorting, setSorting] = useState([])
  const [columnFilters, setColumnFilters] = useState([])
  const [globalFilter, setGlobalFilter] = useState('')
  const [rowSelection, setRowSelection] = useState({})
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: pageSize,
  })

  const c = colorMap[color] || colorMap.primary
  const s = sizeMap[size] || sizeMap.md

  // Memoized columns with selection if enabled
  const tableColumns = useMemo(() => {
    const cols = [...columns]
    
    if (enableRowSelection) {
      cols.unshift({
        id: 'select',
        header: ({ table }) => (
          <button
            type="button"
            onClick={table.getToggleAllRowsSelectedHandler()}
            role="checkbox"
            aria-checked={table.getIsAllRowsSelected()}
            className={`inline-flex items-center justify-center w-4 h-4 rounded-md border transition-colors duration-150 ${
              table.getIsAllRowsSelected()
                ? 'bg-primary-600 border-primary-600 text-white'
                : 'bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700 text-transparent hover:border-primary-400 dark:hover:border-primary-500'
            }`}
          >
            <FiCheck className="w-3.5 h-3.5" />
          </button>
        ),
        cell: ({ row }) => (
          <button type="button" onClick={row.getToggleSelectedHandler()} role="checkbox" aria-checked={row.getIsSelected()}
            className={`inline-flex items-center justify-center w-4 h-4 rounded-md border transition-colors duration-150 ${
              row.getIsSelected()
                ? 'bg-primary-600 border-primary-600 text-white'
                : 'bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700 text-transparent hover:border-primary-400 dark:hover:border-primary-500'
            }`}
          >
            <FiCheck className="w-3.5 h-3.5" />
          </button>
        ),
        enableSorting: false,
        enableColumnFilter: false,
      })
    }
    
    return cols
  }, [columns, enableRowSelection])

  const table = useReactTable({
    data,
    columns: tableColumns,
    state: {
      sorting,
      columnFilters,
      globalFilter,
      rowSelection,
      pagination,
    },
    enableRowSelection,
    onRowSelectionChange: setRowSelection,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onGlobalFilterChange: setGlobalFilter,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    enableSorting,
    enableColumnFilters: enableFiltering,
    enableGlobalFilter,
  })

  // Get container classes based on variant
  const getContainerClasses = () => {
    const baseClasses = 'w-full'
    
    switch (variant) {
      case 'compact':
        return `${baseClasses} bg-white dark:bg-gray-800 rounded-lg border ${c.border} shadow-sm`
      case 'comfortable':
        return `${baseClasses} bg-white dark:bg-gray-800 rounded-xl border ${c.border} shadow-md`
      case 'striped':
        return `${baseClasses} bg-white dark:bg-gray-800 rounded-lg overflow-hidden`
      case 'bordered':
        return `${baseClasses} border ${c.border} rounded-lg overflow-hidden`
      case 'modern':
        return `${baseClasses} bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden`
      case 'minimal':
        return `${baseClasses} bg-transparent`
      case 'cards':
        return `${baseClasses} space-y-4`
      case 'list':
        return `${baseClasses} bg-white dark:bg-gray-800 rounded-lg divide-y divide-gray-200 dark:divide-gray-700`
      case 'grid':
        return `${baseClasses} grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3`
      default:
        return `${baseClasses} bg-white dark:bg-gray-800 rounded-lg border ${c.border}`
    }
  }

  // Get header classes based on variant
  const getHeaderClasses = () => {
    switch (variant) {
      case 'compact':
        return `${c.headerSoft} border-b ${c.border} ${s.headerPadding} font-semibold text-left`
      case 'comfortable':
        return `${c.headerSoft} border-b ${c.border} ${s.headerPadding} font-semibold text-left`
      case 'striped':
        return `${c.headerSoft} border-b ${c.border} ${s.headerPadding} font-semibold text-left`
      case 'bordered':
        return `${c.headerSoft} border-b border-r ${c.border} ${s.headerPadding} font-semibold text-left last:border-r-0`
      case 'modern':
        return `${c.header} ${s.headerPadding} font-semibold text-left`
      case 'minimal':
        return `bg-transparent border-b border-gray-200 dark:border-gray-700 ${s.headerPadding} font-medium text-gray-600 dark:text-gray-300 text-left`
      default:
        return `${c.headerSoft} border-b ${c.border} ${s.headerPadding} font-semibold text-left`
    }
  }

  // Get row classes based on variant
  const getRowClasses = (row, index) => {
    const isSelected = row.getIsSelected()
    const baseClasses = 'transition-colors duration-150'
    
    switch (variant) {
      case 'compact':
        return `${baseClasses} border-b border-gray-200 dark:border-gray-700 last:border-b-0 ${c.row} ${isSelected ? c.selected : ''} ${onRowClick ? 'cursor-pointer' : ''}`
      case 'comfortable':
        return `${baseClasses} border-b border-gray-200 dark:border-gray-700 last:border-b-0 ${c.row} ${isSelected ? c.selected : ''} ${onRowClick ? 'cursor-pointer' : ''}`
      case 'striped':
        return `${baseClasses} ${index % 2 === 1 ? c.striped : ''} ${c.row} ${isSelected ? c.selected : ''} ${onRowClick ? 'cursor-pointer' : ''}`
      case 'bordered':
        return `${baseClasses} border-b border-gray-200 dark:border-gray-700 last:border-b-0 ${c.row} ${isSelected ? c.selected : ''} ${onRowClick ? 'cursor-pointer' : ''}`
      case 'modern':
        return `${baseClasses} border-b border-gray-200 dark:border-gray-700 last:border-b-0 ${c.row} hover:shadow-sm ${isSelected ? c.selected : ''} ${onRowClick ? 'cursor-pointer' : ''}`
      case 'minimal':
        return `${baseClasses} border-b border-gray-100 dark:border-gray-800 last:border-b-0 ${isSelected ? c.selected : ''} ${onRowClick ? 'cursor-pointer' : ''}`
      default:
        return `${baseClasses} border-b border-gray-200 dark:border-gray-700 last:border-b-0 ${c.row} ${isSelected ? c.selected : ''} ${onRowClick ? 'cursor-pointer' : ''}`
    }
  }

  // Get cell classes based on variant
  const getCellClasses = () => {
    switch (variant) {
      case 'compact':
        return `${s.padding} text-gray-700 dark:text-gray-200`
      case 'comfortable':
        return `${s.padding} text-gray-700 dark:text-gray-200`
      case 'bordered':
        return `${s.padding} text-gray-700 dark:text-gray-200 border-r ${c.border} last:border-r-0`
      default:
        return `${s.padding} text-gray-700 dark:text-gray-200`
    }
  }

  // Render different table variants
  const renderTable = () => {
    if (variant === 'cards') {
      return (
        <div className={getContainerClasses()}>
          {table.getRowModel().rows.map((row, index) => (
            <div key={row.id}
              className={`bg-white dark:bg-gray-800 rounded-lg border ${c.border} p-4 ${
                row.getIsSelected() ? c.selected : ''
              } ${onRowClick ? 'cursor-pointer hover:shadow-md' : ''} transition-all duration-200`}
              onClick={() => onRowClick && onRowClick(row.original)}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {row.getVisibleCells().map((cell) => (
                  <div key={cell.id} className="flex flex-col">
                    <span className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">
                      {cell.column.columnDef.header}
                    </span>
                    <span className="text-sm text-gray-900 dark:text-gray-100">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )
    }

    if (variant === 'list') {
      return (
        <div className={getContainerClasses()}>
          {table.getRowModel().rows.map((row, index) => (
            <div key={row.id}
              className={`p-4 ${row.getIsSelected() ? c.selected : ''} ${
                onRowClick ? 'cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700/50' : ''
              } transition-colors duration-150`}
              onClick={() => onRowClick && onRowClick(row.original)}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  {row.getVisibleCells().slice(0, 3).map((cell) => (
                    <div key={cell.id} className="mb-1">
                      <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="flex items-center space-x-2">
                  {row.getVisibleCells().slice(-2).map((cell) => (
                    <span key={cell.id} className="text-sm text-gray-500 dark:text-gray-400">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )
    }

    if (variant === 'grid') {
      return (
        <div className={getContainerClasses()}>
          {table.getRowModel().rows.map((row, index) => (
            <div key={row.id}
              className={`bg-white dark:bg-gray-800 rounded-xl border ${c.border} p-6 ${
                row.getIsSelected() ? c.selected : ''
              } ${onRowClick ? 'cursor-pointer hover:shadow-lg' : ''} transition-all duration-200`}
              onClick={() => onRowClick && onRowClick(row.original)}
            >
              {row.getVisibleCells().map((cell) => (
                <div key={cell.id} className="mb-3 last:mb-0">
                  <div className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">
                    {cell.column.columnDef.header}
                  </div>
                  <div className="text-sm text-gray-900 dark:text-gray-100">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      )
    }

    // Default table rendering
    return (
      <div className={getContainerClasses()}>
        <div className="overflow-x-auto">
          <table className={`w-full ${s.table} ${className}`} {...rest}>
            <thead>
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <th key={header.id}
                      className={`whitespace-nowrap ${getHeaderClasses()} ${
                        header.column.getCanSort() ? 'cursor-pointer select-none' : ''
                      }`}
                      onClick={header.column.getToggleSortingHandler()}
                    >
                      <div className="flex items-center gap-2">
                        {header.isPlaceholder
                          ? null
                          : flexRender(header.column.columnDef.header, header.getContext())}
                        {header.column.getCanSort() && (
                          <span className="flex flex-col">
                            <FiChevronUp
                              className={`${
                                header.column.getIsSorted() === 'asc'
                                  ? 'text-primary-200'
                                  : 'text-gray-300'
                              }`}
                            />
                            <FiChevronDown
                              className={` -mt-1 ${
                                header.column.getIsSorted() === 'desc'
                                  ? 'text-primary-200'
                                  : 'text-gray-300'
                              }`}
                            />
                          </span>
                        )}
                      </div>
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody>
              {table.getRowModel().rows.map((row, index) => (
                <tr key={row.id}
                  className={getRowClasses(row, index)}
                  onClick={() => onRowClick && onRowClick(row.original)}
                >
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className={`whitespace-nowrap ${getCellClasses()}`}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    )
  }

  const selectedRows = table.getFilteredSelectedRowModel().rows
  const totalRows = table.getFilteredRowModel().rows.length

  return (
    <div className="space-y-4">
      {/* Header Section */}
      {(title || description || enableGlobalFilter || actions) && (
        <div className="flex flex-col flex-wrap sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            {title && (
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{title}</h3>
            )}
            {description && (
              <p className="text-sm text-gray-600 dark:text-gray-400">{description}</p>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {enableGlobalFilter && (
              <div className="relative">
                <Input placeholder="Search..." value={globalFilter ?? ''} onChange={(e) => setGlobalFilter(e.target.value)} leadingIcon={<FiSearch />} size="sm" variant="soft" className="w-64"/>
              </div>
            )}
            {actions}
          </div>
        </div>
      )}

      {/* Selection Info */}
      {enableRowSelection && selectedRows.length > 0 && (
        <div className="flex items-center justify-between p-3 bg-primary-500/10 dark:bg-primary-900/20 rounded-lg border border-primary-500/50 dark:border-primary-700">
          <span className="text-sm font-medium text-primary-700 dark:text-primary-300">
            {selectedRows.length} of {totalRows} row(s) selected
          </span>
          <div className="flex items-center gap-2">
            <Button variant="soft" color="primary" size="sm" leftIcon={<FiDownload />}>Export Selected</Button>
            <Button variant="soft" color="danger" size="sm" leftIcon={<FiTrash2 />}>Delete Selected</Button>
          </div>
        </div>
      )}

      {/* Table */}
      {renderTable()}

      {/* Pagination */}
      {enablePagination && (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-4">
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <span>
              Showing {table.getState().pagination.pageIndex * table.getState().pagination.pageSize + 1} to{' '}
              {Math.min(
                (table.getState().pagination.pageIndex + 1) * table.getState().pagination.pageSize,
                table.getFilteredRowModel().rows.length
              )}{' '}
              of {table.getFilteredRowModel().rows.length} results
            </span>
          </div>
          <Pagination color="primary" variant="solid" size="sm"
            total={table.getFilteredRowModel().rows.length}
            page={table.getState().pagination.pageIndex + 1}
            pageSize={table.getState().pagination.pageSize}
            onChange={(page) => table.setPageIndex(page - 1)}
            showFirstLast={true}
            showPrevNext={true}
          />
        </div>
      )}
    </div>
  )
}

export default DataTable;
