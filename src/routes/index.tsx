import { createFileRoute } from '@tanstack/react-router'

import { useAuth } from '@/providers/auth-provider'
import { Button } from '@/components/ui/button'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  const { status, user, login, logout } = useAuth()

  const handleLogin = () => {
    login({
      email: 'admin@boilerplate.com',
      password: 'admin@boilerplate',
    })
  }

  const handleLogout = () => {
    logout()
  }

  return (
    <div className='p-8'>
      <h1 className='mb-4 text-2xl font-bold'>Home Page</h1>

      {status === 'loading' && <p>Loading...</p>}

      {status === 'authenticated' ? (
        <div>
          <p className='mb-4'>Welcome, {user?.email}!</p>
          <Button onClick={handleLogout}>Logout</Button>
        </div>
      ) : (
        <Button onClick={handleLogin}>Login</Button>
      )}
    </div>
  )
}
