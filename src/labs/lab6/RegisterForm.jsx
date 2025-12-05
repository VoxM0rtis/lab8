import React from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { registerThunk } from './authSlice';
import Button from '@mui/material/Button';

// Форма регистрации: отправляет данные на REST сервер (POST /auth/register)
export default function RegisterForm(){
  const dispatch = useDispatch();
  const { status } = useSelector(s=>s.auth);
  const { register, handleSubmit, formState:{errors}, watch } = useForm({ defaultValues:{ email:'', password:'', confirm:'' }, mode:'onBlur' });
  const password = watch('password');

  const onSubmit = (values)=>{
    // В thunk передаём только нужные для сервера поля
    return dispatch(registerThunk({ email: values.email, password: values.password })).unwrap().catch(()=>{});
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ maxWidth: 360, margin: '0 auto', display: 'grid', gap: 12 }}>
      <h3 style={{ margin: 0 }}>Регистрация</h3>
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
      <label>
        <div>Подтверждение пароля</div>
        <input type="password" placeholder="•••••••" {...register('confirm', { required:'Подтвердите пароль', validate:(v)=> v===password || 'Пароли не совпадают' })} />
        {errors.confirm && <div style={{ color: 'tomato', fontSize: 12 }}>{errors.confirm.message}</div>}
      </label>
      {/* Во время запроса блокируем кнопку, чтобы не отправлять форму повторно */}
      <Button
        type="submit"
        variant="contained"
        disabled={status==='loading'}
        sx={{ textTransform: 'none' }}
      >
        {status==='loading' ? 'Регистрируем...' : 'Зарегистрироваться'}
      </Button>
    </form>
  );
}
