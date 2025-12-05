import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';

export default function ProfileAvatarSelector({ avatarOptions, currentAvatar, onSelect }){
  if (!avatarOptions?.length) return null;

  return (
    <Box>
      <Typography variant="subtitle2" sx={{ mb: 1 }}>
        Выберите аватар
      </Typography>
      <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
        {avatarOptions.map((url, index) => {
          const selected = currentAvatar === url;
          return (
            <Card
              key={url || index}
              variant="outlined"
              sx={{
                borderColor: selected ? 'var(--primary)' : 'var(--card-border)',
                borderWidth: selected ? 2 : 1,
                width: 160,
                bgcolor: 'var(--card-bg)',
                color: 'var(--text)'
              }}
            >
              <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1.5 }}>
                <Box
                  sx={{
                    width: 100,
                    height: 100,
                    borderRadius: '50%',
                    overflow: 'hidden',
                    border: '1px solid var(--card-border)',
                  }}
                >
                  <img src={url} alt="avatar option" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </Box>
                <Button
                  type="button"
                  variant={selected ? 'contained' : 'outlined'}
                  size="small"
                  fullWidth
                  onClick={() => onSelect(url)}
                >
                  {selected ? 'Выбрано' : 'Выбрать'}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </Box>
    </Box>
  );
}
