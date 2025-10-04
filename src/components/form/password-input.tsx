'use client';

import { useId, useState } from 'react';

import { EyeIcon, EyeOffIcon, KeyIcon } from 'lucide-react';

import { cn } from '@/lib/utils';

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from '../ui/input-group';

export default function PasswordInput({
  className,
  ...props
}: Omit<React.ComponentProps<'input'>, 'type'>) {
  const id = useId();
  const [isVisible, setIsVisible] = useState<boolean>(false);

  const toggleVisibility = () => setIsVisible(prevState => !prevState);

  return (
    <InputGroup>
      <InputGroupInput
        id={id}
        className={cn('pe-9', className)}
        type={isVisible ? 'text' : 'password'}
        {...props}
      />
      <InputGroupAddon>
        <KeyIcon />
      </InputGroupAddon>
      <InputGroupAddon align='inline-end'>
        <InputGroupButton
          className='rounded-full'
          size='icon-xs'
          onClick={toggleVisibility}
        >
          {isVisible ? (
            <EyeOffIcon size={16} aria-hidden='true' />
          ) : (
            <EyeIcon size={16} aria-hidden='true' />
          )}
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  );
}
