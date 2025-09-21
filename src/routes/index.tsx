import { createFileRoute } from '@tanstack/react-router'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'

export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  return (
    <div>
      Hello World 8{' '}
      <Button
        onClick={() => {
          toast.success('Test success')
        }}
      >
        Test Toast
      </Button>
    </div>
  )
}
