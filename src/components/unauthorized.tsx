import { Link } from '@tanstack/react-router';
import { ShieldXIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { Button } from './ui/button';

export default function Unauthorized() {
  const { t } = useTranslation();

  return (
    <div className='mx-auto flex max-w-lg grow items-center justify-center p-2 text-2xl'>
      <div className='flex flex-col items-center gap-4'>
        <p className='text-4xl font-bold'>
          {t('components.unauthorized.title')}
        </p>
        <p className='text-lg'>{t('components.unauthorized.subtitle')}</p>
        <p className='text-muted-foreground text-center text-sm'>
          {t('components.unauthorized.description')}
        </p>
        <Button asChild>
          <Link to='/'>
            <ShieldXIcon />
            {t('components.unauthorized.goHome')}
          </Link>
        </Button>
      </div>
    </div>
  );
}
