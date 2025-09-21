import { Loader2Icon } from 'lucide-react'

export default function Loader() {
  return (
    <div className='mx-auto mt-8 flex flex-col items-center justify-center gap-2'>
      <Loader2Icon className='animate-spin' />
      <p className='text-muted-foreground mt-2 text-sm'>Loading...</p>
    </div>
  )
}
