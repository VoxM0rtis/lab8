import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateProfileThunk } from './authSlice';
import { fetchFeedback } from './feedbackSlice';
import av1 from './avatars/av1.jpg';
import av2 from './avatars/av2.jpg';
import av3 from './avatars/av3.jpg';
import ProfileHeader from './ProfileHeader';
import ProfileInfoView from './ProfileInfoView';
import ProfileEditForm from './ProfileEditForm';

// Компонент профиля пользователя:
// - отображает основные данные и счётчик отзывов из Redux feedback
// - позволяет перейти в режим редактирования и отправить изменения профиля (PUT /users/:id)

// Пропсы:
// onEditingChange(boolean) — в него Lab6 получает информацию, редактируется ли сейчас профиль
// forceEditing (boolean) — если true, принудительно включает режим редактирования (используется при переходе на /lab6/profile/edit)
// onRequestEdit() — вызывается при нажатии на кнопку «Редактировать профиль», чтобы, например, сделать navigate из Lab6
// onCancelEdit() — вызывается после успешного сохранения/отмены, чтобы родитель мог вернуть пользователя на обычный экран профиля
// onLogout() — опционально, обработчик выхода из профиля (logout)
export default function UserProfile({ onEditingChange, forceEditing, onRequestEdit, onCancelEdit, onLogout }){
  const dispatch = useDispatch();
  const user = useSelector(s=>s.auth.user);
  const feedbackCount = useSelector(s=>s.feedback?.items?.length || 0);

  const profile = user?.profile || {};
  const [editingState, setEditingState] = useState(false);
  const editing = forceEditing !== undefined ? !!forceEditing : editingState;

  const avatarOptions = [av1, av2, av3];

  const onEdit = () => {
    setEditingState(true);
    onEditingChange && onEditingChange(true);
  };

  const onCancel = () => {
    setEditingState(false);
    onEditingChange && onEditingChange(false);
    onCancelEdit && onCancelEdit();
  };

  const handleSubmitProfile = async (values) => {
    if(!user) return;
    await dispatch(updateProfileThunk({ id: user.id, profile: { ...profile, ...values } })).unwrap().catch(()=>{});
    setEditingState(false);
    onEditingChange && onEditingChange(false);
    onCancelEdit && onCancelEdit();
  };

  useEffect(() => {
    // Если компоненту принудительно сказали быть в режиме редактирования (через роут), включаем его
    if (forceEditing) {
      onEdit();
    }
    // Загружаем отзывы, чтобы счётчик был актуальным
    dispatch(fetchFeedback());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [forceEditing, dispatch]);

  const avatarSrc = useMemo(()=>{
    const url = (profile.avatarUrl || '').trim();
    return url || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(user?.email || 'U')}`;
  },[profile.avatarUrl, user?.email]);

  const defaultValues = {
    avatarUrl: profile.avatarUrl || '',
    about: profile.about || '',
    city: profile.city || '',
    website: profile.website || '',
    telegram: profile.telegram || ''
  };

  return (
    <div style={{ display:'grid', gap:16, maxWidth:720, margin:'0 auto' }}>
      <ProfileHeader
        avatarSrc={avatarSrc}
        name={profile.name}
        email={user?.email}
        feedbackCount={feedbackCount}
        editing={editing}
        onEditClick={onRequestEdit ? onRequestEdit : onEdit}
        onLogout={onLogout}
      />

      {!editing && (
        <ProfileInfoView profile={profile} />
      )}

      {editing && (
        <ProfileEditForm
          defaultValues={defaultValues}
          onSubmit={handleSubmitProfile}
          onCancel={onCancel}
          avatarOptions={avatarOptions}
          onLogout={onLogout}
        />
      )}

    </div>
  );
}
