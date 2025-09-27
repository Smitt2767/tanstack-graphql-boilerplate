import { useCallback, useRef, useState } from 'react';

import { toast } from 'sonner';

type CopyFn = (text: string) => Promise<boolean>;

export function useCopyToClipboard(): [boolean, CopyFn] {
  const [copied, setCopied] = useState(false);
  const timeoutId = useRef<ReturnType<typeof setTimeout> | null>(null);

  const copy: CopyFn = useCallback(async text => {
    if (timeoutId.current) clearTimeout(timeoutId.current);

    if (!navigator?.clipboard) {
      toast.error('Clipboard not supported');
      return false;
    }

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);

      timeoutId.current = setTimeout(() => {
        setCopied(false);
      }, 2000);

      return true;
    } catch {
      toast.error('Copy failed');
      return false;
    }
  }, []);

  return [copied, copy];
}
