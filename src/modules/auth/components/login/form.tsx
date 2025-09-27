import { useTransition } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from '@tanstack/react-router';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import PasswordInput from '@/components/form/password-input';
import Spinner from '@/components/spinner';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Route } from '@/routes/(auth)/login';
import type { LoginValues } from '../../schema';

import { loginSchema } from '../../schema';

export default function LoginForm() {
  const [isPending, startTransition] = useTransition();

  const { auth } = Route.useRouteContext();

  const { t } = useTranslation();

  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = (values: LoginValues) => {
    startTransition(async () => {
      await auth.login(values);
    });
  };

  return (
    <Form {...form}>
      <form
        className='flex flex-col gap-6'
        onSubmit={form.handleSubmit(onSubmit)}
      >
        <div className='flex flex-col items-center gap-2 text-center'>
          <h1 className='text-2xl font-bold'>{t('pages.login.title')}</h1>
          <p className='text-muted-foreground text-sm text-balance'>
            {t('pages.login.description')}
          </p>
        </div>
        <div className='grid gap-6'>
          <FormField
            control={form.control}
            name='email'
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('common.form.labels.email')}</FormLabel>
                <FormControl>
                  <Input
                    placeholder={t('common.form.placeholders.email')}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name='password'
            render={({ field }) => (
              <FormItem>
                <div className='flex items-center justify-between'>
                  <FormLabel>{t('common.form.labels.password')}</FormLabel>
                  <Link
                    to='/forgot-password'
                    className='text-muted-foreground hover:text-foreground text-sm hover:underline'
                  >
                    {t('pages.login.forgotPasswordLink')}
                  </Link>
                </div>
                <FormControl>
                  <PasswordInput
                    placeholder={t('common.form.placeholders.password')}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type='submit' className='w-full' disabled={isPending}>
            {isPending && <Spinner />}
            {t('pages.login.loginButton')}
          </Button>
        </div>
      </form>
    </Form>
  );
}
