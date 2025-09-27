import { Separator } from '@/components/ui/separator';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { APP_IDS } from '@/constants';

import { LanguageToggle } from '../language-toggle';
import { ModeToggle } from '../mode-toggle';

export default function Header() {
  return (
    <header className='bg-background/60 sticky top-0 flex h-16 shrink-0 items-center gap-2 border-b backdrop-blur-sm transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12'>
      <div className='flex items-center gap-2 px-4'>
        <SidebarTrigger className='-ml-1' />
        <Separator
          orientation='vertical'
          className='mr-2 data-[orientation=vertical]:h-4'
        />
        <div id={APP_IDS.breadcrumb} />
      </div>
      <div className='ml-auto flex px-4'>
        <LanguageToggle />
        <ModeToggle />
      </div>
    </header>
  );
}
