import React, { useCallback } from 'react';

import { Link } from '@tanstack/react-router';

import { cn } from '@/lib/utils';
import { APP_IDS } from '@/constants';

import Portal from './portal';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from './ui/breadcrumb';
import { Card, CardContent } from './ui/card';
import { Spinner } from './ui/spinner';

const PAGE_ACTIONS_ID = 'page-actions';

export type PageProps = React.ComponentProps<'div'> & {
  children: React.ReactNode;
};

export function Page({ className, ...props }: PageProps) {
  return (
    <div
      className={cn(
        'flex grow flex-col gap-4 overflow-y-auto lg:gap-6',
        className,
      )}
      {...props}
    />
  );
}

export type PageHeaderProps = React.ComponentProps<'div'> & {
  children: React.ReactNode;
};

export function PageHeader({ className, children, ...props }: PageHeaderProps) {
  return (
    <div
      className={cn('flex items-center justify-between', className)}
      {...props}
    >
      <div className='flex flex-col gap-0.5'>{children}</div>
      <div id={PAGE_ACTIONS_ID} />
    </div>
  );
}

export type PageTitleProps = React.ComponentProps<'h4'> & {
  children: React.ReactNode;
};

export function PageTitle({ className, children, ...props }: PageTitleProps) {
  return (
    <h4
      className={cn('text-xl font-semibold lg:text-2xl', className)}
      {...props}
    >
      {children}
    </h4>
  );
}

export type PageDescriptionProps = React.ComponentProps<'p'> & {
  children: React.ReactNode;
};

export function PageDescription({
  className,
  children,
  ...props
}: PageDescriptionProps) {
  return (
    <p
      className={cn('text-muted-foreground line-clamp-2 text-sm', className)}
      {...props}
    >
      {children}
    </p>
  );
}

export type PageActionsProps = React.ComponentProps<'div'> & {
  children: React.ReactNode;
};

export function PageActions({
  className,
  children,
  ...props
}: PageActionsProps) {
  return (
    <div className={cn('ms-2 flex items-center gap-2', className)} {...props}>
      <Portal id={PAGE_ACTIONS_ID}>{children}</Portal>
    </div>
  );
}

export type PageContentProps = React.ComponentProps<typeof Card> & {
  children?: React.ReactNode;
};

export function PageContent({
  className,
  children,
  ...props
}: PageContentProps) {
  return (
    <Card className={cn('grow', className)} {...props}>
      <CardContent className='flex grow flex-col'>{children}</CardContent>
    </Card>
  );
}

export type PageBreadcrumbItem = {
  title: string;
  href?: string;
  loading?: boolean;
};

export type PageBreadcrumbProps = {
  items: PageBreadcrumbItem[];
};

export function PageBreadcrumb({ items }: PageBreadcrumbProps) {
  const renderBreadcrumbContent = useCallback((item: PageBreadcrumbItem) => {
    return item.loading ? (
      <BreadcrumbPage>
        <Spinner className='size-4' />
      </BreadcrumbPage>
    ) : item.href ? (
      <Link to={item.href}>{item.title}</Link>
    ) : (
      <BreadcrumbPage>{item.title}</BreadcrumbPage>
    );
  }, []);

  return (
    <Portal id={APP_IDS.breadcrumb}>
      <Breadcrumb>
        <BreadcrumbList>
          {items.map((item, index) => (
            <React.Fragment key={index}>
              <BreadcrumbItem>{renderBreadcrumbContent(item)}</BreadcrumbItem>
              {index !== items.length - 1 && <BreadcrumbSeparator />}
            </React.Fragment>
          ))}
        </BreadcrumbList>
      </Breadcrumb>
    </Portal>
  );
}
