import { useEffect } from 'react';

import type { ErrorComponentProps } from '@tanstack/react-router';

import { useQueryErrorResetBoundary } from '@tanstack/react-query';
import { Link, useRouter } from '@tanstack/react-router';
import { AlertTriangleIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { env } from '@/lib/env';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Button } from './ui/button';

function Error({ error }: ErrorComponentProps) {
  const { t } = useTranslation();
  const router = useRouter();
  const isDev = env.VITE_NODE_ENV !== 'production';

  const queryClientErrorBoundary = useQueryErrorResetBoundary();

  useEffect(() => {
    queryClientErrorBoundary.reset();
  }, [queryClientErrorBoundary]);

  return (
    <div className='mt-8 flex items-center justify-center p-4'>
      <div className='w-full max-w-lg'>
        <Alert variant='destructive' className='bg-card border-destructive'>
          <AlertTriangleIcon className='size-4' />
          <AlertTitle>{t('components.error.title')}</AlertTitle>
          <AlertDescription>
            {t('components.error.description')}
          </AlertDescription>
        </Alert>
        <div className='mt-4 space-y-4'>
          <Button
            className='w-full'
            onClick={() => {
              router.invalidate();
            }}
          >
            {t('components.error.tryAgain')}
          </Button>
          <Button className='w-full' variant='outline' asChild>
            <Link to='/'>{t('components.error.returnHome')}</Link>
          </Button>

          {isDev ? (
            <Accordion type='single' collapsible className='w-full'>
              <AccordionItem value='error-details'>
                <AccordionTrigger>
                  {t('components.error.viewDetails')}
                </AccordionTrigger>
                <AccordionContent>
                  <div className='bg-muted rounded-md p-4'>
                    <h3 className='mb-2 font-semibold'>
                      {t('components.error.errorMessage')}
                    </h3>
                    <p className='mb-4 text-sm'>{error.message}</p>
                    <h3 className='mb-2 font-semibold'>
                      {t('components.error.stackTrace')}
                    </h3>
                    <pre className='overflow-x-auto text-xs whitespace-pre-wrap'>
                      {error.stack}
                    </pre>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default Error;
