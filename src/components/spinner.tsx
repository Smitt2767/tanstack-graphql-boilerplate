import { Loader2Icon } from 'lucide-react';

import { cn } from '@/lib/utils';

export default function Spinner({
  className,
  ...rest
}: React.ComponentProps<typeof Loader2Icon>) {
  return <Loader2Icon className={cn('animate-spin', className)} {...rest} />;
}
