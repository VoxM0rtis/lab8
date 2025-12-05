import React, { useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import DataTable from './DataTable';
import { deleteUserAdmin, fetchUsers, updateUserAdmin } from './usersSlice';

// Таблица пользователей для админ‑панели лабораторной 8

function UserActionsCell({ user, currentUser, dispatch }) {
  const isBlocked = user.status === 'blocked';
  const canDelete = user.role !== 'admin';
  const isSelf = user.id === currentUser?.id;

  return (
    <Stack direction="row" spacing={1}>
      <Button
        size="small"
        variant="outlined"
        disabled={isSelf}
        onClick={() => {
          dispatch(
            updateUserAdmin({ id: user.id, patch: { status: isBlocked ? 'active' : 'blocked' } }),
          ).unwrap().catch(() => {});
        }}
      >
        {isBlocked ? 'Разблокировать' : 'Заблокировать'}
      </Button>
      {canDelete && !isSelf && (
        <Button
          size="small"
          color="error"
          variant="outlined"
          onClick={() => {
            dispatch(deleteUserAdmin(user.id)).unwrap().catch(() => {});
          }}
        >
          Удалить
        </Button>
      )}
    </Stack>
  );
}

export default function UsersAdminTable() {
  const dispatch = useDispatch();
  const { items, status } = useSelector((s) => s.users);
  const currentUser = useSelector((s) => s.auth.user);

  React.useEffect(() => {
    // Загружаем пользователей при любом изменении пользователя (вход/выход)
    if (currentUser?.role === 'admin') {
      dispatch(fetchUsers());
    }
  }, [dispatch, currentUser?.id, currentUser?.role]); // следим за изменением id и роли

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
        id: 'email',
        header: 'Email',
        accessorKey: 'email',
        cell: ({ getValue }) => (
          <div
            style={{
              maxWidth: 260,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {getValue()}
          </div>
        ),
      },
      {
        id: 'name',
        header: 'Имя',
        accessorFn: (row) => row.profile?.name || '',
      },
      {
        id: 'role',
        header: 'Роль',
        accessorKey: 'role',
        cell: ({ getValue }) => (
          <span style={{ textTransform: 'uppercase', fontSize: 12 }}>{getValue()}</span>
        ),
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
          const user = row.original;
          return <UserActionsCell user={user} currentUser={currentUser} dispatch={dispatch} />;
        },
      },
    ],
    [dispatch, currentUser],
  );

  return (
    <div style={{ display: 'grid', gap: 8 }}>
      <div style={{ fontWeight: 600 }}>Пользователи</div>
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
