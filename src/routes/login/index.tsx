import { createFileRoute } from '@tanstack/react-router'

import { requireGuest } from '@/lib/route-guards'
import { useAuth } from '@/providers/auth-provider'
import { Button } from '@/components/ui/button'

export const Route = createFileRoute('/login/')({
  beforeLoad: requireGuest(),
  component: LoginPage,
})

function LoginPage() {
  const { login } = useAuth()

  const handleLogin = () => {
    login({
      email: 'admin@boilerplate.com',
      password: 'admin@boilerplate',
    })
  }

  return (
    <div className='p-8'>
      <h1 className='mb-4 text-2xl font-bold'>Login</h1>
      <Button onClick={handleLogin}>Login</Button>
    </div>
  )
}
