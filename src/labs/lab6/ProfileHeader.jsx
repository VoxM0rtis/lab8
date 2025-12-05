import React from 'react';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';

export default function ProfileHeader({ avatarSrc, name, email, feedbackCount, editing, onEditClick, onLogout }){
  return (
    <Stack direction="row" spacing={2} alignItems="center">
      <Avatar src={avatarSrc} alt="avatar" sx={{ width: 72, height: 72 }} />
      <Box sx={{ display: 'grid' }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
          {name || 'Без имени'}
        </Typography>
        <Typography variant="body2" sx={{ opacity: 0.8 }}>
          {email}
        </Typography>
        <Typography variant="caption" sx={{ fontSize: 12, opacity: 0.7 }}>
          Отзывов: {feedbackCount}
        </Typography>
      </Box>
      <Box sx={{ marginLeft: 'auto', display: 'flex', gap: 1 }}>
        {!editing && (
          <Button variant="outlined" size="small" onClick={onEditClick}>
            Редактировать профиль
          </Button>
        )}
        {onLogout && (
          <Button variant="outlined" color="error" size="small" onClick={onLogout}>
            Выйти
          </Button>
        )}
      </Box>
    </Stack>
  );
}
