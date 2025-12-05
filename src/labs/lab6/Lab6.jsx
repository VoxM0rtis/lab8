import React, { useEffect, useState, useContext } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Container from '../lab3/Container';
import LoginForm from './LoginForm';
import RegisterForm from './RegisterForm';
import UserProfile from './UserProfile';
import Feedback from './Feedback';
import { logout as authLogout } from './authSlice';
import { AuthContext } from '../lab5/AuthContext';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';

// Здесь объединяются:
// - формы авторизации и регистрации (отправка данных на REST сервер);
// - просмотр и редактирование профиля пользователя;
// - форма обратной связи и список отзывов (GET/POST/DELETE через Redux и REST API).

// forceEditingProfile — внешний флаг, который принудительно включает режим редактирования профиля
export default function Lab6({ forceEditingProfile = false }){
  // useSelector — берём из Redux текущее состояние авторизации и возможную ошибку от сервера
  const { user, status, error } = useSelector(s=>s.auth);
  // useState — локальное состояние вкладки: «Вход» или «Регистрация», пока пользователь не авторизован
  const [mode, setMode] = useState('login');
  // useNavigate — навигация между маршрутами
  const navigate = useNavigate();
  // useDispatch — получаем функцию dispatch для отправки Redux‑экшенов (logout)
  const dispatch = useDispatch();
  // Контекст авторизации из лаб 5: используем только для того, чтобы разлогинить пользователя при входе в лаб 6
  const { logout: logoutLab5 } = useContext(AuthContext);

  // При заходе в лаб 6 гарантированно выходим из авторизации лаб 5
  useEffect(()=>{
    logoutLab5 && logoutLab5();
  },[logoutLab5]);

  // Если пользователь ещё не авторизован через REST API, показываем только формы входа/регистрации
  if(!user){
    // Если пользователь уже авторизован, показываем профиль и блок обратной связи
    return (
      <Container>
        <div style={{ display:'grid', gap:16, maxWidth:720, margin:'0 auto' }}>
          {/* Переключатель между формами авторизации и регистрации */}
          <Stack direction="row" spacing={1} justifyContent="center">
            <Button
              variant={mode === 'login' ? 'contained' : 'outlined'}
              size="small"
              onClick={()=>setMode('login')}
            >
              Вход
            </Button>
            <Button
              variant={mode === 'register' ? 'contained' : 'outlined'}
              size="small"
              onClick={()=>setMode('register')}
            >
              Регистрация
            </Button>
          </Stack>
          {mode==='login' ? <LoginForm/> : <RegisterForm/>}
          {status==='failed' && <div style={{color:'tomato'}}>{error}</div>}
        </div>
      </Container>
    );
  }

  // Отдельные режимы: профиль (маршрут /lab6/profile/edit) и обратная связь (маршрут /lab6)
  if (forceEditingProfile) {
    return (
      <Container>
        <div style={{ display:'grid', gap:24, maxWidth:720, margin:'0 auto' }}>
          <UserProfile
            onEditingChange={()=>{}}
            forceEditing={forceEditingProfile}
            onRequestEdit={()=>navigate('/lab6/profile/edit')}
            onCancelEdit={()=>navigate('/lab6')}
            onLogout={() => { dispatch(authLogout()); navigate('/lab6'); }}
          />
        </div>
      </Container>
    );
  }

  // Режим обратной связи: только информация о пользователе и блок отзывов
  return (
    <Container>
      <div style={{ display:'grid', gap:24, maxWidth:720, margin:'0 auto' }}>
        <Feedback />
      </div>
    </Container>
  );
}
