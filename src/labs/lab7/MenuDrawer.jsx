import React from 'react';
// MUI-компоненты для бокового меню
import Drawer from '@mui/material/Drawer'; // выдвижная боковая панель
import List from '@mui/material/List'; // список элементов
import ListItem from '@mui/material/ListItem'; // элемент списка
import ListItemButton from '@mui/material/ListItemButton'; // кликаемый элемент списка
import ListItemIcon from '@mui/material/ListItemIcon'; // иконка рядом с текстом
import ListItemText from '@mui/material/ListItemText'; // текст элемента списка
import Divider from '@mui/material/Divider'; // разделитель
import Toolbar from '@mui/material/Toolbar'; // отступ для шапки
import Box from '@mui/material/Box'; // универсальный контейнер
// Иконки для пунктов меню
import SchoolIcon from '@mui/icons-material/School'; // иконка для лабораторных (учеба)
// React Router
import { useLocation, useNavigate } from 'react-router-dom';

// Массив пунктов меню для лабораторных
const items = [
  { id: 'lab1', label: 'Лабораторная 1', to: '/lab1' },
  { id: 'lab2', label: 'Лабораторная 2', to: '/lab2' },
  { id: 'lab4', label: 'Лабораторная 4', to: '/lab4' },
  { id: 'lab5', label: 'Лабораторная 5', to: '/lab5' },
  { id: 'lab6', label: 'Лабораторная 6', to: '/lab6' },
  { id: 'lab8', label: 'Лабораторная 8', to: '/lab8' }
];

// Компонент: боковое выдвижное меню с навигацией по лабораторным
export default function MenuDrawer({ open, onClose }) {
  const location = useLocation(); // текущий путь
  const navigate = useNavigate(); // функция навигации

  // Обработчик клика по пункту меню: переход и закрытие меню
  const handleItemClick = (to) => {
    navigate(to);
    if (onClose) {
      onClose();
    }
  };

  return (
    // Боковая панель: открывается слева, стили по теме
    <Drawer
      anchor="left"
      open={open}
      onClose={onClose}
      sx={{
        '& .MuiDrawer-paper': {
          backgroundColor: 'var(--card-bg)', // фон меню
          color: 'var(--text)', // цвет текста
          borderRight: '1px solid var(--card-border)' // правая рамка
        }
      }}
    >
      {/* Контент меню */}
      <Box sx={{ width: 260 }} role="presentation">
        {/* Отступ, чтобы меню не заезжало под шапку */}
        <Toolbar />
        {/* Список лабораторных */}
        <List
          sx={{
            '& .MuiListItemButton-root': {
              color: 'var(--text)' // цвет текста кнопок
            },
            '& .MuiListItemIcon-root': {
              color: 'var(--text)' // цвет иконок
            }
          }}
        >
          {items.map((item) => {
            const selected = location.pathname.startsWith(item.to); // активен ли пункт
            return (
              <ListItem key={item.id} disablePadding>
                <ListItemButton selected={selected} onClick={() => handleItemClick(item.to)}>
                  <ListItemIcon>
                    <SchoolIcon />
                  </ListItemIcon>
                  <ListItemText primary={item.label} />
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>
        {/* Разделитель (можно добавить другие разделы меню ниже) */}
        <Divider />
      </Box>
    </Drawer>
  );
}
