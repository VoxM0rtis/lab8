import React from 'react';
// MUI-компоненты
import Container from '@mui/material/Container'; // центрирующий контейнер
import Typography from '@mui/material/Typography'; // текстовые элементы
import Paper from '@mui/material/Paper'; // карточка/панель с фоном и рамкой
import Box from '@mui/material/Box'; // универсальный контейнер

// Компонент: главная страница с описанием и навигацией
export default function HomePage() {
  return (
    // Центрируем контент по горизонтали с отступами
    <Container maxWidth="md" sx={{ py: 4 }}>
      {/* Карточка с информацией о странице */}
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
          Главная
        </Typography>
        {/* Описание страницы */}
        <Typography variant="body1" sx={{ mb: 2 }}>
          Это главная страница лабораторной работы 7. Здесь можно перейти к лабораторным,
          профилю пользователя и форме обратной связи.
        </Typography>
        {/* Подсказки по навигации */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          <Typography variant="body2">
            Используйте меню слева (иконка в шапке) для навигации по лабораторным.
          </Typography>
          <Typography variant="body2">
            В нижнем меню находятся быстрые действия: переход к профилю и обратной связи.
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
}
