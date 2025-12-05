import React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';

export default function ProfileInfoView({ profile }){
  const hasDetails = profile.about || profile.city || profile.website || profile.telegram;

  return (
    <Card
      variant="outlined"
      sx={{
        bgcolor: 'var(--card-bg)',
        color: 'var(--text)',
        borderColor: 'var(--card-border)'
      }}
    >
      <CardContent>
        {profile.about && (
          <div>
            <Typography variant="subtitle2" component="div">
              О себе:
            </Typography>
            <Typography
              variant="body2"
              sx={{
                whiteSpace:'pre-wrap',
                wordBreak:'break-word',
                overflow:'hidden',
                maxHeight: 200,
                maskImage: 'linear-gradient(180deg, black 80%, transparent)',
                WebkitMaskImage: 'linear-gradient(180deg, black 80%, transparent)'
              }}
            >
              {profile.about}
            </Typography>
          </div>
        )}
        <Stack spacing={0.75} sx={{ mt: profile.about ? 1.5 : 0 }}>
          {profile.city && (
            <Typography variant="body2">
              <b>Город:</b> {profile.city}
            </Typography>
          )}
          {profile.website && (
            <Typography variant="body2">
              <b>Сайт:</b>{' '}
              <Link href={profile.website} target="_blank" rel="noreferrer">
                {profile.website}
              </Link>
            </Typography>
          )}
          {profile.telegram && (
            <Typography variant="body2">
              <b>Telegram:</b>{' '}
              <Link
                href={`https://t.me/${profile.telegram.replace(/^@/, '')}`}
                target="_blank"
                rel="noreferrer"
              >
                @{profile.telegram.replace(/^@/, '')}
              </Link>
            </Typography>
          )}
          {!hasDetails && (
            <Typography variant="body2" sx={{ opacity: 0.7 }}>
              Профиль пуст..
            </Typography>
          )}
        </Stack>
      </CardContent>
    </Card>
  );
}
