import { useTransition } from 'react';

import { getRouteApi } from '@tanstack/react-router';
import { Bell, ChevronsUpDown, LogOut, User } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { getInitials } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/components/ui/sidebar';

import { Spinner } from '../ui/spinner';

const Route = getRouteApi('/_main');

export function NavUser() {
  const { auth } = Route.useRouteContext();
  const { isMobile } = useSidebar();
  const { t } = useTranslation();
  const [isPending, startTransition] = useTransition();

  const { user, isAuthenticated } = auth;
  if (!isAuthenticated) return null;

  const userName = [user.firstName, user.lastName].filter(Boolean).join(' ');
  const initials = getInitials(user.firstName, user.lastName);

  const handleLogout = () => {
    startTransition(async () => {
      await auth.logout();
    });
  };

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size='lg'
              className='data-[state=open]:bg-sidebar-accent group/menu-button'
            >
              <Avatar className='group-hover/menu-button:bg-sidebar group-data-[state=open]/menu-button:bg-sidebar h-8 w-8 rounded-lg'>
                {user.profileImage && (
                  <AvatarImage src={user.profileImage} alt={userName} />
                )}
                <AvatarFallback className='rounded-lg'>
                  {initials}
                </AvatarFallback>
              </Avatar>
              <div className='grid flex-1 text-left text-sm leading-tight'>
                <span className='truncate font-medium'>{userName}</span>
                <span className='truncate text-xs'>{user.email}</span>
              </div>
              <ChevronsUpDown className='ml-auto size-4' />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className='w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg'
            side={isMobile ? 'bottom' : 'right'}
            align='end'
            sideOffset={4}
          >
            <DropdownMenuLabel className='p-0 font-normal'>
              <div className='flex items-center gap-2 px-1 py-1.5 text-left text-sm'>
                <Avatar className='h-8 w-8 rounded-lg'>
                  {user.profileImage && (
                    <AvatarImage src={user.profileImage} alt={userName} />
                  )}
                  <AvatarFallback className='rounded-lg'>
                    {initials}
                  </AvatarFallback>
                </Avatar>
                <div className='grid flex-1 text-left text-sm leading-tight'>
                  <span className='truncate font-medium'>{userName}</span>
                  <span className='truncate text-xs'>{user.email}</span>
                </div>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <User />
                {t('components.layout.sidebar.menus.profile')}
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Bell />
                {t('components.layout.sidebar.menus.notifications')}
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem disabled={isPending} onClick={handleLogout}>
              {isPending ? <Spinner /> : <LogOut />}
              {t('components.layout.sidebar.logout')}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
