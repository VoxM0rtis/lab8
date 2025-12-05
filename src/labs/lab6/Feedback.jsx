import React, { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { addFeedback, fetchFeedback } from './feedbackSlice';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';

// Блок обратной связи:
// - при монтировании запрашивает список отзывов (GET /feedback)
// - отправляет новый отзыв (POST /feedback)
// - позволяет удалить отзыв (DELETE /feedback/:id)
export default function Feedback(){
  const dispatch = useDispatch();
  const { items, status } = useSelector(s=>s.feedback);
  const auth = useSelector(s=>s.auth.user);
  const { register, handleSubmit, reset, formState:{errors} } = useForm({ defaultValues:{ name: auth?.profile?.name || '', message:'' }, mode:'onBlur' });

  useEffect(()=>{
    // Однократный запрос списка отзывов
    if(status==='idle'){
      dispatch(fetchFeedback());
    }
  },[status, dispatch]);

  const onSubmit = (values)=>{
    // Добавляем отзыв, привязывая его к текущему пользователю по userId
    return dispatch(addFeedback({ userId: auth?.id, ...values })).unwrap().then(()=>reset()).catch(()=>{});
  }

  const currentUserAvatarSrc = useMemo(()=>{
    if (!auth) return '';
    const profile = auth.profile || {};
    const url = (profile.avatarUrl || '').trim();
    return url || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(auth.email || 'U')}`;
  }, [auth]);

  return (
    <div style={{ display:'grid', gap:16 }}>
      <form onSubmit={handleSubmit(onSubmit)} style={{ display:'grid', gap:12, maxWidth:520, margin:'0 auto' }}>
        <h3 style={{ margin: 0 }}>Обратная связь</h3>
        <label>
          <div>Имя</div>
          <input type="text" placeholder="Иван" {...register('name', { required:'Введите имя', minLength:{ value:2, message:'Минимум 2 символа' } })} />
          {errors.name && <div style={{ color: 'tomato', fontSize: 12 }}>{errors.name.message}</div>}
        </label>
        <label>
          <div>Сообщение</div>
          <textarea rows={4} placeholder="Ваш отзыв..." {...register('message', { required:'Введите сообщение', minLength:{ value:5, message:'Минимум 5 символов' } })} />
          {errors.message && <div style={{ color: 'tomato', fontSize: 12 }}>{errors.message.message}</div>}
        </label>
        <Button
          type="submit"
          variant="contained"
          disabled={status==='loading'}
          sx={{ textTransform: 'none' }}
        >
          {status==='loading' ? 'Отправляем...' : 'Отправить отзыв'}
        </Button>
      </form>

      <div style={{ maxWidth: 520, margin:'0 auto' }}>
        <h4 style={{ margin: '12px 0' }}>Список отзывов</h4>
        {items.length===0 && <div>Пока нет отзывов</div>}
        <ul style={{ listStyle:'none', padding:0, margin:0, display:'grid', gap:8 }}>
          {items.map(item=> (
            <li key={item.id} style={{ border:'1px solid var(--card-border)', borderRadius:8, padding:12, display:'grid', gap:6 }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                  <Avatar
                    src={item.userId && auth && item.userId === auth.id ? currentUserAvatarSrc : `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(item.name || 'U')}`}
                    sx={{ width: 32, height: 32, fontSize: 14 }}
                  >
                    {(item.name || '?').trim().charAt(0).toUpperCase()}
                  </Avatar>
                  <div style={{ fontWeight:600 }}>{item.name}</div>
                </div>
              </div>
              <div style={{ whiteSpace:'pre-wrap' }}>{item.message}</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
