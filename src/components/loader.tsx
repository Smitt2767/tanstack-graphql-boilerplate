import { Loader2Icon } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Loader() {
  const { t } = useTranslation();

  return (
    <div className='mx-auto mt-8 flex grow flex-col items-center justify-center gap-2'>
      <Loader2Icon className='animate-spin' />
      <p className='text-muted-foreground mt-2 text-sm'>
        {t('components.loader.loading')}
      </p>
    </div>
  );
}
