import { t } from 'i18next';
import z from 'zod';

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .email(t('common.form.errors.email.invalid'))
    .min(1, t('common.form.errors.email.required')),
  password: z.string().min(1, t('common.form.errors.password.required')),
});

export const forgotPasswordSchema = z.object({
  email: z
    .string()
    .trim()
    .email(t('common.form.errors.email.invalid'))
    .min(1, t('common.form.errors.email.required')),
});

export type LoginValues = z.infer<typeof loginSchema>;
export type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;
