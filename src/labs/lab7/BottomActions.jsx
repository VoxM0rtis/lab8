import React from 'react';
// MUI-компоненты для нижней панели навигации
import Paper from '@mui/material/Paper'; // контейнер с тенью/фоном
import BottomNavigation from '@mui/material/BottomNavigation'; // навигационная панель
import BottomNavigationAction from '@mui/material/BottomNavigationAction'; // отдельная кнопка/вкладка
// Иконки для кнопок
import HomeIcon from '@mui/icons-material/Home'; // иконка "Главная"
import PersonIcon from '@mui/icons-material/Person'; // иконка "Профиль"
import FeedbackIcon from '@mui/icons-material/Feedback'; // иконка "Обратная связь"
// Хуки React Router для работы с адресом и навигацией
import { useLocation, useNavigate } from 'react-router-dom';

// Вспомогательная функция: определяет, какой пункт нижнего меню активен по текущему URL
const getValueFromPath = (path) => {
  if (path.startsWith('/lab6/profile')) return 'profile'; // страница редактирования профиля
  if (path.startsWith('/lab6')) return 'feedback'; // страница обратной связи
  return 'home'; // главная страница
};

// Компонент: нижняя панель с быстрыми действиями (Главная, Профиль, Обратная связь)
export default function BottomActions() {
  const location = useLocation(); // текущий путь/URL
  const navigate = useNavigate(); // функция для перехода по страницам
  const [value, setValue] = React.useState(getValueFromPath(location.pathname)); // активный пункт меню

  // Синхронизация активного пункта с изменением URL
  React.useEffect(() => {
    setValue(getValueFromPath(location.pathname));
  }, [location.pathname]);

  // Обработчик клика по пункту меню
  const handleChange = (event, newValue) => {
    setValue(newValue);
    if (newValue === 'home') navigate('/'); // перейти на главную
    if (newValue === 'profile') navigate('/lab6/profile/edit'); // перейти в профиль
    if (newValue === 'feedback') navigate('/lab6'); // перейти к обратной связи
  };

  return (
    // Контейнер нижней панели: фиксированное позиционирование внизу экрана, стили по теме
    <Paper
      elevation={3}
      sx={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 1200,
        backgroundColor: 'var(--card-bg)', // фон из CSS-переменной темы
        color: 'var(--text)', // цвет текста из темы
        borderTop: '1px solid var(--card-border)' // верхняя рамка из темы
      }}
    >
      {/* Компонент MUI для нижнего меню */}
      <BottomNavigation
        value={value}
        onChange={handleChange}
        sx={{
          backgroundColor: 'transparent', // фон прозрачный, чтобы использовать Paper
          '& .MuiBottomNavigationAction-root': {
            color: 'var(--text)' // цвет иконок и текста кнопок
          },
          '& .Mui-selected': {
            color: 'var(--primary)' // цвет активной кнопки
          }
        }}
      >
        {/* Кнопка "Главная" */}
        <BottomNavigationAction label="Главная" value="home" icon={<HomeIcon />} />
        {/* Кнопка "Профиль" (ведёт на страницу редактирования профиля) */}
        <BottomNavigationAction label="Профиль" value="profile" icon={<PersonIcon />} />
        {/* Кнопка "Обратная связь" (ведёт на страницу отзывов) */}
        <BottomNavigationAction label="Обратная связь" value="feedback" icon={<FeedbackIcon />} />
      </BottomNavigation>
    </Paper>
  );
}
