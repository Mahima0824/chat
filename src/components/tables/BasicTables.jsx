import React from 'react';

// Basic Table component with multiple variants like Button component
// Props:
// - variant: 'simple' | 'striped' | 'bordered' | 'hover' | 'minimal' | 'modern' | 'classic' | 'gradient'
// - size: 'sm' | 'md' | 'lg'
// - color: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'purple' | 'pink' | 'teal' | 'indigo'
// - rounded: boolean
// - shadow: boolean
// - responsive: boolean
// - data: array of objects
// - columns: array of column definitions

const colorMap = {
  primary: {
    header: 'bg-primary-500 text-white dark:bg-primary-600',
    headerSoft: 'bg-primary-500/15 text-primary-700 dark:text-primary-200',
    row: 'hover:bg-primary-500/10 dark:hover:bg-primary-900/20',
    border: 'border-primary-500/50 dark:border-primary-700',
    striped: 'odd:bg-primary-25 dark:odd:bg-primary-900/10'
  },
  secondary: {
    header: 'bg-slate-500 text-white dark:bg-slate-600',
    headerSoft: 'bg-slate-50 text-slate-700 dark:bg-slate-800/50 dark:text-slate-200',
    row: 'hover:bg-slate-50 dark:hover:bg-slate-800/50',
    border: 'border-slate-200 dark:border-slate-700',
    striped: 'odd:bg-slate-25 dark:odd:bg-slate-800/30'
  },
  success: {
    header: 'bg-emerald-500 text-white dark:bg-emerald-600',
    headerSoft: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-200',
    row: 'hover:bg-emerald-50 dark:hover:bg-emerald-900/20',
    border: 'border-emerald-200 dark:border-emerald-700',
    striped: 'odd:bg-emerald-25 dark:odd:bg-emerald-900/10'
  },
  danger: {
    header: 'bg-rose-500 text-white dark:bg-rose-600',
    headerSoft: 'bg-rose-50 text-rose-700 dark:bg-rose-900/20 dark:text-rose-200',
    row: 'hover:bg-rose-50 dark:hover:bg-rose-900/20',
    border: 'border-rose-200 dark:border-rose-700',
    striped: 'odd:bg-rose-25 dark:odd:bg-rose-900/10'
  },
  warning: {
    header: 'bg-amber-500 text-white dark:bg-amber-600',
    headerSoft: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-200',
    row: 'hover:bg-amber-50 dark:hover:bg-amber-900/20',
    border: 'border-amber-200 dark:border-amber-700',
    striped: 'odd:bg-amber-25 dark:odd:bg-amber-900/10'
  },
  info: {
    header: 'bg-cyan-500 text-white dark:bg-cyan-600',
    headerSoft: 'bg-cyan-50 text-cyan-700 dark:bg-cyan-900/20 dark:text-cyan-200',
    row: 'hover:bg-cyan-50 dark:hover:bg-cyan-900/20',
    border: 'border-cyan-200 dark:border-cyan-700',
    striped: 'odd:bg-cyan-25 dark:odd:bg-cyan-900/10'
  },
  purple: {
    header: 'bg-purple-500 text-white dark:bg-purple-600',
    headerSoft: 'bg-purple-50 text-purple-700 dark:bg-purple-900/20 dark:text-purple-200',
    row: 'hover:bg-purple-50 dark:hover:bg-purple-900/20',
    border: 'border-purple-200 dark:border-purple-700',
    striped: 'odd:bg-purple-25 dark:odd:bg-purple-900/10'
  },
  pink: {
    header: 'bg-pink-500 text-white dark:bg-pink-600',
    headerSoft: 'bg-pink-50 text-pink-700 dark:bg-pink-900/20 dark:text-pink-200',
    row: 'hover:bg-pink-50 dark:hover:bg-pink-900/20',
    border: 'border-pink-200 dark:border-pink-700',
    striped: 'odd:bg-pink-25 dark:odd:bg-pink-900/10'
  },
  teal: {
    header: 'bg-teal-500 text-white dark:bg-teal-600',
    headerSoft: 'bg-teal-50 text-teal-700 dark:bg-teal-900/20 dark:text-teal-200',
    row: 'hover:bg-teal-50 dark:hover:bg-teal-900/20',
    border: 'border-teal-200 dark:border-teal-700',
    striped: 'odd:bg-teal-25 dark:odd:bg-teal-900/10'
  },
  indigo: {
    header: 'bg-indigo-500 text-white dark:bg-indigo-600',
    headerSoft: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-200',
    row: 'hover:bg-indigo-50 dark:hover:bg-indigo-900/20',
    border: 'border-indigo-200 dark:border-indigo-700',
    striped: 'odd:bg-indigo-25 dark:odd:bg-indigo-900/10'
  }
}

const sizeMap = {
  sm: {
    table: 'text-xs',
    padding: 'ltr:px-2 rtl:px-2 py-1',
    headerPadding: 'ltr:px-2 rtl:px-2 py-2'
  },
  md: {
    table: 'text-sm',
    padding: 'ltr:px-3 rtl:px-3 py-2',
    headerPadding: 'ltr:px-3 rtl:px-3 py-3'
  },
  lg: {
    table: 'text-base',
    padding: 'ltr:px-4 rtl:px-4 py-3',
    headerPadding: 'ltr:px-4 rtl:px-4 py-4'
  }
}

const BasicTables = ({
  variant = 'simple',
  size = 'md',
  color = 'primary',
  rounded = false,
  shadow = false,
  responsive = true,
  data = [],
  columns = [],
  className = '',
  // expandable rows
  rowKey = 'id',
  expandedRowKeys = [],
  onExpand = undefined,
  expandedRowRender = undefined,
  ...rest
}) => {
  const c = colorMap[color] || colorMap.primary
  const s = sizeMap[size] || sizeMap.md

  // Base table classes
  const baseTable = `w-full ${s.table} ${className}`
  
  // Container classes
  const containerClasses = `
    ${responsive ? 'overflow-x-auto ' : ''}
    ${rounded ? 'rounded-lg overflow-hidden' : ''}
    ${shadow ? 'shadow-lg' : ''}
    ${variant === 'bordered' ? `border ${c.border}` : ''}
    ${variant === 'modern' ? 'bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700' : ''}
    ${variant === 'gradient' ? 'ltr:bg-gradient-to-br rtl:bg-gradient-to-bl from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-xl shadow-lg' : ''}
    max-w-full
  `.trim()

  // Header classes based on variant
  const getHeaderClasses = () => {
    switch (variant) {
      case 'simple':
        return `${c.headerSoft} border-b ${c.border} ${s.headerPadding} font-semibold ltr:text-left rtl:text-right`
      case 'striped':
        return `${c.headerSoft} border-b ${c.border} ${s.headerPadding} font-semibold ltr:text-left rtl:text-right`
      case 'bordered':
        return `${c.headerSoft} border-b ${c.border} ${s.headerPadding} font-semibold ltr:text-left rtl:text-right`
      case 'hover':
        return `${c.headerSoft} border-b ${c.border} ${s.headerPadding} font-semibold ltr:text-left rtl:text-right`
      case 'minimal':
        return `bg-transparent border-b border-gray-200 dark:border-gray-700 ${s.headerPadding} font-medium text-gray-600 dark:text-gray-300 ltr:text-left rtl:text-right`
      case 'modern':
        return `${c.header} ${s.headerPadding} font-semibold ltr:text-left rtl:text-right first:ltr:rounded-tl-lg first:rtl:rounded-tr-lg last:ltr:rounded-tr-lg last:rtl:rounded-tl-lg`
      case 'classic':
        return `bg-gray-100 dark:bg-gray-700 border-b-2 ${c.border} ${s.headerPadding} font-bold text-gray-700 dark:text-gray-200 ltr:text-left rtl:text-right`
      case 'gradient':
        return `ltr:bg-gradient-to-r rtl:bg-gradient-to-l ${c.header} ${s.headerPadding} font-semibold ltr:text-left rtl:text-right shadow-sm`
      default:
        return `${c.headerSoft} border-b ${c.border} ${s.headerPadding} font-semibold ltr:text-left rtl:text-right`
    }
  }

  // Row classes based on variant
  const getRowClasses = (index) => {
    const baseRowClasses = `border-b border-gray-200 dark:border-gray-700 last:border-b-0 transition-colors duration-150`
    
    switch (variant) {
      case 'simple':
        return baseRowClasses
      case 'striped':
        return `${baseRowClasses} ${index % 2 === 1 ? c.striped : ''}`
      case 'bordered':
        return `${baseRowClasses} ltr:border-l rtl:border-r ltr:border-r rtl:border-l ${c.border}`
      case 'hover':
        return `${baseRowClasses} ${c.row} cursor-pointer`
      case 'minimal':
        return `border-b border-gray-100 dark:border-gray-800 last:border-b-0`
      case 'modern':
        return `${baseRowClasses} ${c.row} hover:shadow-sm`
      case 'classic':
        return `${baseRowClasses} hover:bg-gray-50 dark:hover:bg-gray-700/50`
      case 'gradient':
        return `${baseRowClasses} hover:bg-white/50 dark:hover:bg-gray-800/50 backdrop-blur-sm`
      default:
        return baseRowClasses
    }
  }

  // Cell classes
  const getCellClasses = () => {
    return `${s.padding} text-gray-700 dark:text-gray-200`
  }

  if (!data.length || !columns.length) {
    return (
      <div className="text-center py-8 text-gray-500 dark:text-gray-400">
        No data available
      </div>
    )
  }

  return (
    <div className={containerClasses}>
      <table className={baseTable} {...rest}>
        <thead>
          <tr>
            {columns.map((column, index) => (
              <th
                key={column.key || index}
                className={`whitespace-nowrap ${getHeaderClasses()}`}
              >
                {column.label || column.key}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, rowIndex) => {
            const key = typeof rowKey === 'function' ? rowKey(row) : row[rowKey] ?? rowIndex
            const isExpanded = Array.isArray(expandedRowKeys) && expandedRowKeys.includes(key)
            return (
              <React.Fragment key={key}>
                <tr
                  className={getRowClasses(rowIndex)}
                  onClick={onExpand ? () => onExpand(row, isExpanded) : undefined}
                  style={onExpand ? { cursor: 'pointer' } : undefined}
                >
                  {columns.map((column, colIndex) => (
                    <td
                      key={`${key}-${colIndex}`}
                      className={`whitespace-nowrap ${getCellClasses()}`}
                    >
                      {column.render ? column.render(row[column.key], row, rowIndex, { expanded: isExpanded }) : row[column.key]}
                    </td>
                  ))}
                </tr>
                {expandedRowRender && (
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <td colSpan={columns.length} className="p-0">
                      <div className={`transition-all duration-300 ease-out ${isExpanded ? 'max-h-96 opacity-100 mt-2' : 'max-h-0 opacity-0 mt-0'} overflow-hidden`}>
                        {expandedRowRender(row)}
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export default BasicTables
