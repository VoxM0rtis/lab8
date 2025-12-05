import React, { useMemo, useEffect } from 'react';
// Redux
import { useSelector, useDispatch } from 'react-redux';
// React Router
import { useNavigate } from 'react-router-dom';
// MUI-компоненты
import Container from '@mui/material/Container'; // контейнер для центрирования контента
import Typography from '@mui/material/Typography'; // текстовые элементы
import Paper from '@mui/material/Paper'; // карточка/панель с фоном и рамкой
import Box from '@mui/material/Box'; // универсальный контейнер
import Stack from '@mui/material/Stack'; // контейнер для выравнивания элементов
// Компоненты профиля из lab6
import ProfileHeader from '../lab6/ProfileHeader'; // аватар + имя + email + счётчик отзывов + кнопки
import ProfileInfoView from '../lab6/ProfileInfoView'; // отображение полей профиля (о себе, город, сайт, телеграм)
// Redux-экшены
import { logout as authLogout } from '../lab6/authSlice'; // экшен для выхода из аккаунта
import { fetchFeedback } from '../lab6/feedbackSlice'; // экшен для загрузки отзывов

// Компонент: страница "О себе" с информацией о профиле пользователя
export default function AboutPage() {
  const user = useSelector(s => s.auth.user); // текущий пользователь из Redux
  const feedbackCount = useSelector(s => s.feedback?.items?.length || 0); // количество отзывов
  const profile = user?.profile || {}; // данные профиля
  const navigate = useNavigate(); // навигация
  const dispatch = useDispatch(); // отправка Redux-экшенов

  // Загружаем отзывы при монтировании, чтобы счётчик был актуальным
  useEffect(() => {
    dispatch(fetchFeedback());
  }, [dispatch]);

  // URL аватара: если не задан — генерируется по email через Dicebear
  const avatarSrc = useMemo(() => {
    const url = (profile.avatarUrl || '').trim();
    return url || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(user?.email || 'U')}`;
  }, [profile.avatarUrl, user?.email]);

  return (
    // Центрируем контент по горизонтали с отступами
    <Container maxWidth="md" sx={{ py: 4 }}>
      {/* Карточка с информацией */}
      <Paper
        elevation={1}
        sx={{
          p: 3,
          bgcolor: 'var(--card-bg)', // фон из темы
          color: 'var(--text)', // цвет текста из темы
          border: '1px solid var(--card-border)' // рамка из темы
        }}
      >
        {/* Заголовок страницы */}
        <Typography variant="h5" gutterBottom>
          О себе
        </Typography>

        {/* Если пользователь не авторизован */}
        {!user && (
          <Typography variant="body1">
            Чтобы увидеть информацию о профиле, авторизуйтесь в лабораторной 6.
          </Typography>
        )}

        {/* Если пользователь авторизован */}
        {user && (
          <Box sx={{ display: 'grid', gap: 2, mt: 2, maxWidth: 720, mx: 'auto' }}>
            {/* Хедер профиля: аватар, имя, email, счётчик отзывов, кнопки */}
            <Stack direction="row" spacing={1} alignItems="center" justifyContent="space-between">
              <ProfileHeader
                avatarSrc={avatarSrc}
                name={profile.name}
                email={user.email}
                feedbackCount={feedbackCount}
                editing={false}
                onEditClick={() => navigate('/lab6/profile/edit')}
                onLogout={() => {
                  dispatch(authLogout());
                  navigate('/lab6');
                }}
              />
            </Stack>
            {/* Поля профиля: о себе, город, сайт, телеграм */}
            <ProfileInfoView profile={profile} />
          </Box>
        )}
      </Paper>
    </Container>
  );
}
