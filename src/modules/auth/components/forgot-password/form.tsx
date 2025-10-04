import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from '@tanstack/react-router';
import { ArrowLeftIcon, MailIcon } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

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
import type { ForgotPasswordValues } from '../../schema';

import useForgotPasswordMutation from '../../hooks/use-forgot-password-mutation';
import { forgotPasswordSchema } from '../../schema';

export default function ForgotPasswordForm() {
  const { t } = useTranslation();

  const forgotPasswordMutation = useForgotPasswordMutation();

  const form = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: '',
    },
  });

  const onSubmit = async (values: ForgotPasswordValues) => {
    try {
      await forgotPasswordMutation.mutateAsync(values);

      form.reset();
    } catch {
      //
    }
  };

  return (
    <Form {...form}>
      <form
        className='flex flex-col gap-6'
        onSubmit={form.handleSubmit(onSubmit)}
      >
        <div className='flex flex-col items-center gap-2 text-center'>
          <h1 className='text-2xl font-bold'>
            {t('pages.forgotPassword.title')}
          </h1>
          <p className='text-muted-foreground text-sm text-balance'>
            {t('pages.forgotPassword.description')}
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
          <Button
            type='submit'
            className='w-full'
            disabled={forgotPasswordMutation.isPending}
          >
            {forgotPasswordMutation.isPending && <Spinner />}
            {t('pages.forgotPassword.sendResetLinkButton')}
          </Button>
          <div className='text-center'>
            <Link
              to='/login'
              className='text-muted-foreground hover:text-foreground inline-flex items-center gap-2 text-sm hover:underline'
            >
              <ArrowLeftIcon className='h-4 w-4' />
              {t('pages.forgotPassword.backToLoginLink')}
            </Link>
          </div>
        </div>
      </form>
    </Form>
  );
}
