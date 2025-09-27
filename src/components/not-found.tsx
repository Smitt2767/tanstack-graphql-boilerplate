import { Link } from '@tanstack/react-router';
import { ArrowLeftIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { Button } from './ui/button';

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <div className='mx-auto flex max-w-lg grow items-center justify-center p-2 text-2xl'>
      <div className='flex flex-col items-center gap-4'>
        <p className='text-4xl font-bold'>{t('components.notFound.title')}</p>
        <p className='text-lg'>{t('components.notFound.subtitle')}</p>
        <p className='text-muted-foreground text-center text-sm'>
          {t('components.notFound.description')}
        </p>
        <Button asChild>
          <Link to='/'>
            <ArrowLeftIcon />
            {t('components.notFound.goHome')}
          </Link>
        </Button>
      </div>
    </div>
  );
}
