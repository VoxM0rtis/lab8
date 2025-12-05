import React, { useContext } from 'react';
import { AuthContext } from './AuthContext';
import { useSelector, useDispatch } from 'react-redux';
import { logout as logoutRedux } from '../lab6/authSlice';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';

// Профиль пользователя в шапке: показывает email/логин и кнопку выхода
export default function Profile() {
  // Все хуки должны вызываться всегда и в одном и том же порядке
  const { user, logout } = useContext(AuthContext); // читаем пользователя и экшен выхода
  const ruser = useSelector((s) => s.auth.user);
  const dispatch = useDispatch();
  const theme = useTheme();
  const isMdUp = useMediaQuery(theme.breakpoints.up('md'));

  const effectiveUser = ruser ? { username: ruser.email } : user;
  const onLogout = () => { (ruser ? dispatch(logoutRedux()) : logout()); };

  if (!effectiveUser) {
    // если не авторизован — ничего не показываем
    return null;
  }

  if (!isMdUp) {
    // На маленьких экранах профиль в хедере не показываем, чтобы не ломать верстку
    return null;
  }

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
      <Typography
        variant="body2"
        sx={{
          color: 'var(--header-text)',
          maxWidth: 220,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap'
        }}
      >
        {effectiveUser.username}
      </Typography>
      <Button
        variant="outlined"
        size="small"
        onClick={onLogout}
        sx={{ textTransform: 'none' }}
      >
        Выйти
      </Button> {/* разлогин */}
    </Box>
  );
}
