import { useTransition } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import { getRouteApi, Link } from '@tanstack/react-router';
import { MailIcon } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import PasswordInput from '@/components/form/password-input';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from '@/components/ui/input-group';
import { Spinner } from '@/components/ui/spinner';
import type { LoginValues } from '../../schema';

import { loginSchema } from '../../schema';

const Route = getRouteApi('/_auth/login/');

export default function LoginForm() {
  const [isPending, startTransition] = useTransition();
  const { redirectTo } = Route.useSearch();

  const { auth } = Route.useRouteContext();

  const { t } = useTranslation();

  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: 'smit.vekariya@logicwind.com',
      password: 'Smit@1234567890',
    },
  });

  const onSubmit = (values: LoginValues) => {
    startTransition(async () => {
      await auth.login({ ...values, redirectTo });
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
                  <InputGroup>
                    <InputGroupInput
                      placeholder={t('common.form.placeholders.email')}
                      {...field}
                    />
                    <InputGroupAddon>
                      <MailIcon />
                    </InputGroupAddon>
                  </InputGroup>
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
                <FormLabel>{t('common.form.labels.password')}</FormLabel>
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
          <div className='text-center'>
            <Link
              to='/forgot-password'
              className='text-muted-foreground hover:text-foreground text-sm hover:underline'
            >
              {t('pages.login.forgotPasswordLink')}
            </Link>
          </div>
        </div>
      </form>
    </Form>
  );
}
