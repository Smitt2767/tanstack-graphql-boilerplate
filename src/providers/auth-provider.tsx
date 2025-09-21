import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react'

import type { ReactNode } from 'react'

import type { UserFragmentFragment } from '@/types/__generated__/graphql'
import Storage from '@/lib/storage'
import useLoginMutation from '@/modules/auth/hooks/use-login-mutation'

type AuthProviderProps = {
  children: ReactNode
}

type AuthProviderState =
  | {
      status: 'loading'
      user: null
    }
  | { status: 'authenticated'; user: UserFragmentFragment }
  | { status: 'unauthenticated'; user: null }

type AuthProviderContextValue = AuthProviderState & {
  login: (data: { email: string; password: string }) => Promise<void>
}

const AuthProviderContext = createContext<AuthProviderContextValue | null>(null)

const initialState: AuthProviderState = {
  status: 'loading',
  user: null,
}

export default function AuthProvider({ children }: AuthProviderProps) {
  const [state, setState] = useState(initialState)

  const loginMutation = useLoginMutation()

  const login: AuthProviderContextValue['login'] = useCallback(
    async data => {
      try {
        const { emailPasswordLogIn } = await loginMutation.mutateAsync(data)

        const user = emailPasswordLogIn?.data?.user
        const token = emailPasswordLogIn?.data?.token
        const refreshToken = emailPasswordLogIn?.data?.refreshToken

        if (!user || !token || !refreshToken) throw new Error()

        Storage.set('accessToken', token)
        Storage.set('refreshToken', refreshToken)
        setState(prev => ({ ...prev, status: 'authenticated', user }))
      } catch {
        Storage.clear()
        setState(prev => ({ ...prev, status: 'unauthenticated', user: null }))
      }
    },
    [loginMutation],
  )

  const value = useMemo(() => ({ ...state, login }), [state, login])

  return (
    <AuthProviderContext.Provider value={value}>
      {children}
    </AuthProviderContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthProviderContext)

  if (!context) throw new Error('useAuth must be used within a AuthProvider')

  return context
}
