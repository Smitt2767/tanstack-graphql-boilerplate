import { useTranslation } from 'react-i18next';

import LogoFull from '@/assets/icons/logo-full.svg?react';

export default function Loader() {
  const { t } = useTranslation();
  return (
    <div className='text-primary mx-auto mt-8 flex grow flex-col items-center justify-center gap-3'>
      <LogoFull />
      <svg height={40} viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'>
        <title>{t('components.loader.loading')}</title>
        <circle cx='4' cy='12' fill='currentColor' r='2'>
          <animate
            attributeName='cy'
            begin='0;ellipsis3.end+0.25s'
            calcMode='spline'
            dur='0.6s'
            id='ellipsis1'
            keySplines='.33,.66,.66,1;.33,0,.66,.33'
            values='12;6;12'
          />
        </circle>
        <circle cx='12' cy='12' fill='currentColor' r='2'>
          <animate
            attributeName='cy'
            begin='ellipsis1.begin+0.1s'
            calcMode='spline'
            dur='0.6s'
            keySplines='.33,.66,.66,1;.33,0,.66,.33'
            values='12;6;12'
          />
        </circle>
        <circle cx='20' cy='12' fill='currentColor' r='2'>
          <animate
            attributeName='cy'
            begin='ellipsis1.begin+0.2s'
            calcMode='spline'
            dur='0.6s'
            id='ellipsis3'
            keySplines='.33,.66,.66,1;.33,0,.66,.33'
            values='12;6;12'
          />
        </circle>
      </svg>
    </div>
  );
}
