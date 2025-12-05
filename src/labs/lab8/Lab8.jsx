import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Container from '../lab3/Container';
import UsersAdminTable from './UsersAdminTable';
import FeedbackAdminTable from './FeedbackAdminTable';
import FeedbackReadOnly from './FeedbackReadOnly';
import { fetchUsers } from './usersSlice';
import { fetchFeedback } from '../lab6/feedbackSlice';

// Главный компонент лабораторной 8: админ‑панель и read‑only отзывы для обычных пользователей
export default function Lab8() {
  const dispatch = useDispatch();
  const user = useSelector((s) => s.auth.user);

  React.useEffect(() => {
    // Всегда загружаем отзывы при любом изменении пользователя
    dispatch(fetchFeedback());

    // Если пользователь — админ, загружаем список пользователей
    if (user?.role === 'admin') {
      dispatch(fetchUsers());
    }
  }, [dispatch, user?.id, user?.role]); // следим за изменением id и роли

  if (!user) {
    return (
      <Container>
        <div style={{ maxWidth: 720, margin: '0 auto', display: 'grid', gap: 16 }}>
          <h2 style={{ margin: 0 }}>Лабораторная 8. Администрирование</h2>
          <div>
            Для доступа к админ-панели или просмотру отзывов авторизуйтесь в лабораторной 6.
          </div>
        </div>
      </Container>
    );
  }

  if (user.role !== 'admin') {
    return (
      <Container>
        <div style={{ maxWidth: 720, margin: '0 auto', display: 'grid', gap: 16 }}>
          <h2 style={{ margin: 0 }}>Лабораторная 8. Обратная связь</h2>
          <div style={{ fontSize: 14, opacity: 0.8 }}>
            Вы вошли как обычный пользователь. Блок обратной связи доступен только для чтения.
          </div>
          <FeedbackReadOnly />
        </div>
      </Container>
    );
  }

  return (
    <Container>
      <div style={{ maxWidth: 960, margin: '0 auto', display: 'grid', gap: 24 }}>
        <h2 style={{ margin: 0 }}>Лабораторная 8. Администрирование</h2>
        <div style={{ display: 'grid', gap: 24 }}>
          <UsersAdminTable />
          <FeedbackAdminTable />
        </div>
      </div>
    </Container>
  );
}
