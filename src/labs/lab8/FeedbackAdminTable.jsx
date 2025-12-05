import React, { useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import DataTable from './DataTable';
import { deleteFeedback, fetchFeedback, updateFeedbackThunk } from '../lab6/feedbackSlice';

function FeedbackActionsCell({ item, dispatch }) {
  const isBlocked = item.status === 'blocked';

  return (
    <Stack direction="row" spacing={1}>
      <Button
        size="small"
        variant="outlined"
        onClick={() => {
          dispatch(
            updateFeedbackThunk({ id: item.id, payload: { status: isBlocked ? 'active' : 'blocked' } }),
          ).unwrap().catch(() => {});
        }}
      >
        {isBlocked ? 'Разблокировать' : 'Заблокировать'}
      </Button>
      <Button
        size="small"
        color="error"
        variant="outlined"
        onClick={() => {
          dispatch(deleteFeedback(item.id)).unwrap().catch(() => {});
        }}
      >
        Удалить
      </Button>
    </Stack>
  );
}

export default function FeedbackAdminTable() {
  const dispatch = useDispatch();
  const { items, status } = useSelector((s) => s.feedback);
  const auth = useSelector((s) => s.auth.user);

  React.useEffect(() => {
    // Загружаем отзывы при любом изменении пользователя (вход/выход)
    dispatch(fetchFeedback());
  }, [dispatch, auth?.id]); // следим за изменением id

  const columns = useMemo(
    () => [
      {
        id: 'id',
        header: 'ID',
        accessorKey: 'id',
        cell: ({ getValue }) => (
          <div
            style={{
              fontFamily:
                'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
              fontSize: 12,
              minWidth: 40,
            }}
          >
            {getValue()}
          </div>
        ),
      },
      {
        id: 'userId',
        header: 'User ID',
        accessorKey: 'userId',
        cell: ({ getValue }) => (
          <div
            style={{
              fontFamily:
                'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
              fontSize: 12,
              minWidth: 60,
            }}
          >
            {getValue() ?? '-'}
          </div>
        ),
      },
      {
        id: 'name',
        header: 'Имя',
        accessorKey: 'name',
      },
      {
        id: 'message',
        header: 'Сообщение',
        accessorKey: 'message',
        cell: ({ getValue }) => {
          const value = getValue();
          return (
            <div
              style={{
                whiteSpace: 'pre-wrap',
                maxWidth: 360,
              }}
            >
              {value}
            </div>
          );
        },
      },
      {
        id: 'status',
        header: 'Статус',
        accessorKey: 'status',
        cell: ({ getValue }) => {
          const v = getValue();
          const color = v === 'blocked' ? 'tomato' : v === 'active' ? 'seagreen' : 'inherit';
          return (
            <span style={{ fontSize: 12, fontWeight: 600, color }}>{v}</span>
          );
        },
      },
      {
        id: 'actions',
        header: 'Действия',
        cell: ({ row }) => {
          const item = row.original;
          return <FeedbackActionsCell item={item} dispatch={dispatch} />;
        },
      },
    ],
    [dispatch],
  );

  return (
    <div style={{ display: 'grid', gap: 8 }}>
      <div style={{ fontWeight: 600 }}>Отзывы</div>
      {status === 'loading' && <div>Загрузка...</div>}
      {status === 'failed' && <div style={{ color: 'tomato' }}>Ошибка загрузки</div>}
      {status === 'succeeded' && (
        <DataTable
          columns={columns}
          data={items}
          height={360}
          rowKey={(row) => String(row.id)}
        />
      )}
    </div>
  );
}
