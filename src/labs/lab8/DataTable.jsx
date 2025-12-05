import React, { useMemo, useRef, useState } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';
import {flexRender,getCoreRowModel,getSortedRowModel,useReactTable,} from '@tanstack/react-table';

// Универсальная таблица с сортировкой, перетаскиванием колонок и виртуализацией строк
export default function DataTable({ columns, data, height = 400, rowKey }) {
  const memoColumns = useMemo(() => columns, [columns]);
  const memoData = useMemo(() => data, [data]);

  const [sorting, setSorting] = useState([]);
  const [columnOrder, setColumnOrder] = useState(() => memoColumns.map((c) => c.id || c.accessorKey));

  const table = useReactTable({
    data: memoData,
    columns: memoColumns,
    state: { sorting, columnOrder },
    onSortingChange: setSorting,
    onColumnOrderChange: setColumnOrder,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getRowId: rowKey,
  });

  const rows = table.getRowModel().rows;

  const parentRef = useRef(null);

  const rowVirtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 44,
    overscan: 5,
  });

  const virtualRows = rowVirtualizer.getVirtualItems();

  const [draggingColumnId, setDraggingColumnId] = useState(null);

  const handleDragStart = (columnId) => {
    setDraggingColumnId(columnId);
  };

  const handleDrop = (targetColumnId) => {
    if (!draggingColumnId || draggingColumnId === targetColumnId) return;
    setColumnOrder((old) => {
      const newOrder = [...old];
      const fromIndex = newOrder.indexOf(draggingColumnId);
      const toIndex = newOrder.indexOf(targetColumnId);
      if (fromIndex === -1 || toIndex === -1) return old;
      newOrder.splice(fromIndex, 1);
      newOrder.splice(toIndex, 0, draggingColumnId);
      return newOrder;
    });
    setDraggingColumnId(null);
  };

  return (
    <div
      style={{
        border: '1px solid var(--card-border)',
        borderRadius: 8,
        overflow: 'hidden',
        background: 'var(--card-bg)',
      }}
    >
      <div
        style={{
          overflowX: 'auto',
        }}
      >
        <div
          style={{
            height,
            overflowY: 'auto',
            position: 'relative',
            minWidth: 600,
          }}
          ref={parentRef}
        >
          <table style={{ borderCollapse: 'collapse', width: '100%' }}>
            <thead style={{ position: 'sticky', top: 0, zIndex: 3, background: 'var(--card-bg)' }}>
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header, index) => {
                    const columnId = header.column.id;
                    const isFirst = index === 0;
                    return (
                      <th
                        key={header.id}
                        draggable
                        onDragStart={() => handleDragStart(columnId)}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={() => handleDrop(columnId)}
                        onClick={header.column.getToggleSortingHandler()}
                        style={{
                          position: isFirst ? 'sticky' : undefined,
                          left: isFirst ? 0 : undefined,
                          zIndex: isFirst ? 4 : 3,
                          background: 'var(--card-bg)',
                          borderBottom: '1px solid var(--card-border)',
                          padding: '6px 12px',
                          textAlign: 'left',
                          fontSize: 12,
                          fontWeight: 600,
                          cursor: header.column.getCanSort() ? 'pointer' : 'default',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {header.isPlaceholder
                          ? null
                          : flexRender(header.column.columnDef.header, header.getContext())}
                        {header.column.getCanSort() && (
                          <span style={{ marginLeft: 4, fontSize: 10 }}>
                            {{ asc: '▲', desc: '▼' }[header.column.getIsSorted()] || ''}
                          </span>
                        )}
                      </th>
                    );
                  })}
                </tr>
              ))}
            </thead>
            <tbody>
              {virtualRows.map((virtualRow) => {
                const row = rows[virtualRow.index];
                if (!row) return null;
                return (
                  <tr
                    key={row.id}
                    style={{
                      // virtualRow.size приходит из react-virtual и соответствует estimateSize
                      height: virtualRow.size,
                    }}
                  >
                    {row.getVisibleCells().map((cell, index) => {
                      const isFirst = index === 0;
                      return (
                        <td
                          key={cell.id}
                          style={{
                            position: isFirst ? 'sticky' : undefined,
                            left: isFirst ? 0 : undefined,
                            zIndex: isFirst ? 2 : 1,
                            background: 'var(--card-bg)',
                            borderBottom: '1px solid var(--card-border)',
                            padding: '8px 12px',
                            verticalAlign: 'top',
                          }}
                        >
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
