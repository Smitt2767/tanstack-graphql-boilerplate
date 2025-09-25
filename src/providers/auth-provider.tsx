import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'

import type { ReactNode } from 'react'

import { useQueryClient } from '@tanstack/react-query'
import z from 'zod'

import type { UserFragmentFragment } from '@/types/__generated__/graphql'
import { router } from '@/lib/router'
import Storage from '@/lib/storage'
import { currentUserQueryOptions } from '@/modules/auth/hooks/use-current-user-query'
import useLoginMutation from '@/modules/auth/hooks/use-login-mutation'
import useLogoutMutation from '@/modules/auth/hooks/use-logout-mutation'

type AuthProviderProps = {
  children: ReactNode
}

type AuthState =
  | {
      status: 'loading'
      user: null
    }
  | {
      status: 'authenticated'
      user: UserFragmentFragment
    }
  | { status: 'unauthenticated'; user: null }

export type AuthContext = AuthState & {
  login: (data: {
    email: string
    password: string
    redirectTo?: string
  }) => Promise<void>
  logout: (data?: { redirectTo?: string }) => Promise<void>
}

const AuthContext = createContext<AuthContext | null>(null)

const initialState: AuthState = {
  status: 'loading',
  user: null,
}

export default function AuthProvider({ children }: AuthProviderProps) {
  const [state, setState] = useState(initialState)
  const queryClient = useQueryClient()
  const loginMutation = useLoginMutation()
  const logoutMutation = useLogoutMutation()

  useEffect(() => {
    ;(async () => {
      try {
        const accessToken = Storage.get('accessToken', z.string())
        if (!accessToken) throw new Error()

        const { me } = await queryClient.fetchQuery(currentUserQueryOptions)

        if (!me) throw new Error()

        setState({
          status: 'authenticated',
          user: me,
        })
      } catch {
        Storage.remove('accessToken')
        Storage.remove('refreshToken')
        setState({
          status: 'unauthenticated',
          user: null,
        })
      }
    })()
  }, [queryClient])

  const login: AuthContext['login'] = useCallback(
    async data => {
      try {
        const { loginAdminUser } = await loginMutation.mutateAsync(data)

        const user = loginAdminUser?.data
        const token = loginAdminUser?.accessToken
        const refreshToken = loginAdminUser?.refreshToken

        if (!user || !token || !refreshToken) throw new Error()

        Storage.set('accessToken', token)
        Storage.set('refreshToken', refreshToken)

        setState(prev => ({
          ...prev,
          status: 'authenticated',
          user,
        }))

        router.navigate({ to: data.redirectTo ?? '/' })
      } catch {
        Storage.remove('accessToken')
        Storage.remove('refreshToken')
        setState(prev => ({
          ...prev,
          status: 'unauthenticated',
          user: null,
        }))
      }
    },
    [loginMutation],
  )

  const logout: AuthContext['logout'] = useCallback(
    async (data = {}) => {
      try {
        await logoutMutation.mutateAsync()
      } finally {
        queryClient.clear()
        Storage.remove('accessToken')
        Storage.remove('refreshToken')
        setState(prev => ({
          ...prev,
          status: 'unauthenticated',
          user: null,
        }))

        router.navigate({ to: data.redirectTo ?? '/login' })
      }
    },
    [queryClient, logoutMutation],
  )

  const value = useMemo(
    () => ({ ...state, login, logout }),
    [state, login, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)

  if (!context) throw new Error('useAuth must be used within a AuthProvider')

  return context
}
