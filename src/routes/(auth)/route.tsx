import { createFileRoute, Outlet } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';

import { LanguageToggle } from '@/components/language-toggle';
import { ModeToggle } from '@/components/mode-toggle';
import LogoFull from '@/assets/icons/logo-full.svg?react';
import Logo from '@/assets/icons/logo.svg?react';

export const Route = createFileRoute('/(auth)')({
  component: RouteComponent,
});

function RouteComponent() {
  const { t } = useTranslation();

  return (
    <div className='grid min-h-svh lg:grid-cols-2'>
      <div className='bg-muted relative hidden flex-col items-center justify-center lg:flex'>
        <LogoFull />
      </div>
      <div className='flex flex-col gap-4 p-6 md:p-10'>
        <div className='flex items-center justify-between'>
          <div className='flex justify-center gap-2 md:justify-start'>
            <div className='text-primary-foreground flex size-6 items-center justify-center rounded-md'>
              <Logo />
            </div>
            {t('app.title')}
          </div>
          <div className='flex gap-2'>
            <LanguageToggle />
            <ModeToggle />
          </div>
        </div>
        <div className='flex flex-1 items-center justify-center'>
          <div className='w-full max-w-sm'>
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}
