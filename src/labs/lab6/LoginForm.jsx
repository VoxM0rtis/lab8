import React from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { loginThunk } from './authSlice';
import Button from '@mui/material/Button';

// Форма авторизации: отправляет email и пароль на REST сервер (POST /auth/login)
export default function LoginForm(){
  const dispatch = useDispatch();
  const { status } = useSelector(s=>s.auth);
  const { register, handleSubmit, formState:{errors} } = useForm({ defaultValues:{ email:'', password:'' }, mode:'onBlur' });

  const onSubmit = (values)=>{
    // Диспатчим thunk, который вызывает api.login и обновляет Redux‑состояние auth
    return dispatch(loginThunk(values)).unwrap().catch(()=>{});
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ maxWidth: 360, margin: '0 auto', display: 'grid', gap: 12 }}>
      <h3 style={{ margin: 0 }}>Авторизация</h3>
      <label>
        <div>Email</div>
        <input type="email" placeholder="you@example.com" {...register('email', { required:'Введите email', pattern:{ value:/^[^\s@]+@[^\s@]+\.[^\s@]+$/, message:'Некорректный email' } })} />
        {errors.email && <div style={{ color: 'tomato', fontSize: 12 }}>{errors.email.message}</div>}
      </label>
      <label>
        <div>Пароль</div>
        <input type="password" placeholder="•••••••" {...register('password', { required:'Введите пароль', minLength:{ value:6, message:'Минимум 6 символов' } })} />
        {errors.password && <div style={{ color: 'tomato', fontSize: 12 }}>{errors.password.message}</div>}
      </label>
      {/* Кнопка блокируется во время отправки запроса */}
      <Button
        type="submit"
        variant="contained"
        disabled={status==='loading'}
        sx={{ textTransform: 'none' }}
      >
        {status==='loading' ? 'Входим...' : 'Войти'}
      </Button>
    </form>
  );
}
