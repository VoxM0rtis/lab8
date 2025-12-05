import React, { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Avatar from '@mui/material/Avatar';
import { fetchFeedback } from '../lab6/feedbackSlice';

function FeedbackItem({ item, auth, currentUserAvatarSrc }) {
  const isCurrentUser = item.userId && auth && item.userId === auth.id;
  const avatarSrc = isCurrentUser
    ? currentUserAvatarSrc
    : `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(item.name || 'U')}`;

  return (
    <li
      style={{
        border: '1px solid var(--card-border)',
        borderRadius: 8,
        padding: 12,
        display: 'grid',
        gap: 6,
        opacity: item.status === 'blocked' ? 0.5 : 1,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Avatar src={avatarSrc} sx={{ width: 32, height: 32, fontSize: 14 }}>
            {(item.name || '?').trim().charAt(0).toUpperCase()}
          </Avatar>
          <div style={{ fontWeight: 600 }}>{item.name}</div>
        </div>
        {item.status === 'blocked' && (
          <div style={{ fontSize: 12, color: 'tomato' }}>Заблокирован</div>
        )}
      </div>
      <div style={{ whiteSpace: 'pre-wrap' }}>{item.message}</div>
    </li>
  );
}

export default function FeedbackReadOnly() {
  const dispatch = useDispatch();
  const { items, status } = useSelector((s) => s.feedback);
  const auth = useSelector((s) => s.auth.user);

  useEffect(() => {
    dispatch(fetchFeedback());
  }, [dispatch, auth?.id]);

  const currentUserAvatarSrc = useMemo(() => {
    if (!auth) return '';
    const profile = auth.profile || {};
    const url = (profile.avatarUrl || '').trim();
    return url || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(auth.email || 'U')}`;
  }, [auth]);

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <div style={{ maxWidth: 520, margin: '0 auto' }}>
        <h3 style={{ margin: 0 }}>Обратная связь (только чтение)</h3>
        <p style={{ margin: '4px 0 12px', fontSize: 14, opacity: 0.8 }}>
          Оставлять и редактировать отзывы может только администратор. Здесь отображаются все отзывы.
        </p>
        <h4 style={{ margin: '12px 0' }}>Список отзывов</h4>
        {status === 'loading' && <div>Загрузка...</div>}
        {status === 'failed' && <div style={{ color: 'tomato' }}>Ошибка загрузки</div>}
        {status === 'succeeded' && (
          <>
            {items.length === 0 && <div>Пока нет отзывов</div>}
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 8 }}>
              {items.map((item) => (
                <FeedbackItem
                  key={item.id}
                  item={item}
                  auth={auth}
                  currentUserAvatarSrc={currentUserAvatarSrc}
                />
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}
