import { Link } from '@tanstack/react-router'
import { ArrowLeftIcon } from 'lucide-react'

import { Button } from './ui/button'

export default function NotFound() {
  return (
    <div className='mx-auto flex max-w-lg grow items-center justify-center p-2 text-2xl'>
      <div className='flex flex-col items-center gap-4'>
        <p className='text-4xl font-bold'>404</p>
        <p className='text-lg'>Page Not Found</p>
        <p className='text-muted-foreground text-center text-sm'>
          Sorry, the page you are looking for does not exist or has been moved.
          Please check the URL for typos, or return to the homepage. If you
          believe this is an error, feel free to contact support.
        </p>
        <Button asChild>
          <Link to='/'>
            <ArrowLeftIcon />
            Go Home
          </Link>
        </Button>
      </div>
    </div>
  )
}
