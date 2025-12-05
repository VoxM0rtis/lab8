import React from 'react';
import { useForm } from 'react-hook-form';
import ProfileAvatarSelector from './ProfileAvatarSelector';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';

const textFieldStyles = {
  '& .MuiInputBase-root': {
    backgroundColor: 'var(--card-bg)',
    color: 'var(--text)'
  },
  '& .MuiOutlinedInput-notchedOutline': {
    borderColor: 'var(--card-border)'
  },
  '&:hover .MuiOutlinedInput-notchedOutline': {
    borderColor: 'var(--primary)'
  },
  '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
    borderColor: 'var(--primary)'
  }
};

const fields = [
  {
    name: 'about',
    label: 'О себе',
    type: 'multiline',
    placeholder: 'Коротко о себе...',
    rows: 6,
    maxLength: 300,
    message: 'Максимум 300 символов'
  },
  {
    name: 'city',
    label: 'Город',
    type: 'text',
    placeholder: 'Барнаул',
    maxLength: 60,
    message: 'Максимум 60 символов'
  },
  {
    name: 'website',
    label: 'Сайт',
    type: 'url',
    placeholder: 'https://example.com',
    pattern: { value: /^https?:\/\//i, message: 'Введите валидный URL (http/https)' }
  },
  {
    name: 'telegram',
    label: 'Telegram',
    type: 'text',
    placeholder: '@username',
    maxLength: 64,
    message: 'Максимум 64 символа'
  }
];

export default function ProfileEditForm({ defaultValues, onSubmit, onCancel, avatarOptions }){
  const { register, handleSubmit, reset, formState:{ errors, isDirty, isSubmitting }, setValue, watch } = useForm({
    defaultValues,
    mode: 'onBlur'
  });

  const currentAvatar = watch('avatarUrl');

  const renderField = (field) => {
    const commonProps = {
      fullWidth: true,
      placeholder: field.placeholder,
      error: !!errors[field.name],
      helperText: errors[field.name]?.message,
      sx: textFieldStyles,
      ...register(field.name, {
        ...(field.maxLength && { maxLength: { value: field.maxLength, message: field.message } }),
        ...(field.pattern && { pattern: field.pattern }),
        ...(field.required && { required: field.required })
      })
    };

    if (field.type === 'multiline') {
      return (
        <TextField
          multiline
          rows={field.rows}
          {...commonProps}
        />
      );
    }

    return (
      <TextField
        type={field.type}
        {...commonProps}
      />
    );
  };

  const aboutValue = watch('about');

  const handleCancel = () => {
    reset(defaultValues);
    onCancel();
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      sx={{ display: 'grid', gap: 2, maxWidth: 560, mx: 'auto' }}
    >
      <Typography variant="h6" sx={{ m: 0 }}>
        Редактирование профиля
      </Typography>

      <ProfileAvatarSelector
        avatarOptions={avatarOptions}
        currentAvatar={currentAvatar}
        onSelect={(url) => setValue('avatarUrl', url, { shouldDirty: true })}
      />

      {fields.map((field) => (
        <Box key={field.name}>
          <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
            {field.label}
          </Typography>
          {renderField(field)}
          {field.name === 'about' && (
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 0.5 }}>
              <Typography variant="caption" sx={{ opacity: 0.7 }}>
                {aboutValue.length}/300
              </Typography>
            </Box>
          )}
        </Box>
      ))}

      <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
        <Button type="submit" variant="contained" disabled={!isDirty || isSubmitting}>
          Сохранить
        </Button>
        <Button type="button" variant="text" onClick={handleCancel}>
          Отмена
        </Button>
      </Stack>
    </Box>
  );
}
