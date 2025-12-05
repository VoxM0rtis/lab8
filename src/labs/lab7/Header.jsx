import React from 'react';
// MUI-компоненты для шапки приложения
import AppBar from '@mui/material/AppBar'; // панель приложения (верхняя шапка)
import Toolbar from '@mui/material/Toolbar'; // контейнер для элементов внутри AppBar
import IconButton from '@mui/material/IconButton'; // иконка-кнопка (бургер-меню, тема)
import Typography from '@mui/material/Typography'; // текстовые элементы
import Button from '@mui/material/Button'; // обычные кнопки навигации
import Box from '@mui/material/Box'; // контейнер для flex-разметки
import useMediaQuery from '@mui/material/useMediaQuery'; // хук для медиа-запросов (адаптив)
import { useTheme as useMuiTheme } from '@mui/material/styles'; // хук для доступа к MUI-теме
// Иконки
import MenuIcon from '@mui/icons-material/Menu'; // иконка бургер-меню
import Brightness4Icon from '@mui/icons-material/Brightness4'; // иконка "тёмная тема"
import Brightness7Icon from '@mui/icons-material/Brightness7'; // иконка "светлая тема"
// React Router
import { useLocation, useNavigate } from 'react-router-dom';
// Контекст темы приложения
import { useTheme as useAppTheme } from '../lab4/ThemeContext';
// Компонент профиля пользователя (справа в шапке)
import Profile from '../lab5/Profile';

// Компонент: верхняя шапка приложения с навигацией, переключателем темы и профилем
export default function Header({ onMenuClick }) {
  const { theme, toggleTheme } = useAppTheme(); // текущая тема (light/dark) и функция переключения
  const muiTheme = useMuiTheme(); // MUI-тема для медиа-запросов
  const isMdUp = useMediaQuery(muiTheme.breakpoints.up('md')); // true на экранах md и шире
  const location = useLocation(); // текущий путь
  const navigate = useNavigate(); // функция для навигации

  // Определяем, какой пункт навигации активен
  const isHome = location.pathname === '/' || location.pathname === '/lab2';
  const isAbout = location.pathname === '/about';

  return (
    // Панель приложения: фиксированная вверху, стили по CSS-переменным темы
    <AppBar
      position="static"
      elevation={0}
      sx={{
        backgroundColor: 'var(--header-bg)', // фон шапки
        color: 'var(--header-text)', // цвет текста
        borderBottom: '1px solid var(--card-border)' // нижняя рамка
      }}
    >
      <Toolbar sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        {/* Кнопка открытия бокового меню (бургер) */}
        <IconButton
          edge="start"
          color="inherit"
          onClick={onMenuClick}
          sx={{ mr: 1 }}
        >
          <MenuIcon />
        </IconButton>
        {/* Заголовок приложения */}
        <Typography variant="h6" sx={{ flexShrink: 0 }}>
          Лабораторные работы
        </Typography>
        {/* Навигационные кнопки: только на средних/больших экранах */}
        {isMdUp && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, ml: 2 }}>
            {/* Кнопка "Главная" */}
            <Button
              color="inherit"
              onClick={() => navigate('/')}
              sx={{ textTransform: 'none', fontWeight: isHome ? 700 : 500 }}
            >
              Главная
            </Button>
            {/* Кнопка "О себе" */}
            <Button
              color="inherit"
              onClick={() => navigate('/about')}
              sx={{ textTransform: 'none', fontWeight: isAbout ? 700 : 500 }}
            >
              О себе
            </Button>
          </Box>
        )}
        {/* Распорка, чтобы профиль и тема были справа */}
        <Box sx={{ flexGrow: 1 }} />
        {/* Кнопка переключения темы (светлая/тёмная) */}
        <IconButton color="inherit" onClick={toggleTheme} sx={{ mr: 1 }}>
          {theme === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
        </IconButton>
        {/* Профиль пользователя (email + кнопка выхода) */}
        <Profile />
      </Toolbar>
    </AppBar>
  );
}
