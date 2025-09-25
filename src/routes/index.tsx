import { createFileRoute } from '@tanstack/react-router'

import { requireAuth } from '@/lib/route-guards'
import { useAuth } from '@/providers/auth-provider'
import { Button } from '@/components/ui/button'

export const Route = createFileRoute('/')({
  beforeLoad: requireAuth(),
  component: HomePage,
})

function HomePage() {
  const { status, user, logout } = useAuth()

  const handleLogout = () => {
    logout()
  }

  return (
    <div className='p-8'>
      <h1 className='mb-4 text-2xl font-bold'>Home Page</h1>

      {status === 'loading' && <p>Loading...</p>}

      {status === 'authenticated' && (
        <div>
          <p className='mb-4'>Welcome, {user?.email}!</p>
          <Button onClick={handleLogout}>Logout</Button>
        </div>
      )}
    </div>
  )
}
