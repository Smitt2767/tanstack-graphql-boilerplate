import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react'

import type { ReactNode } from 'react'

import { useQueryClient } from '@tanstack/react-query'
import z from 'zod'

import type {
  RolePermission,
  UserFragmentFragment,
} from '@/types/__generated__/graphql'
import Storage from '@/lib/storage'
import { currentUserQueryOptions } from '@/modules/auth/hooks/use-current-user-query'
import useLoginMutation from '@/modules/auth/hooks/use-login-mutation'
import useLogoutMutation from '@/modules/auth/hooks/use-logout-mutation'
import { userPermissionsQueryOptions } from '@/modules/auth/hooks/use-user-permissions'

type AuthProviderProps = {
  children: ReactNode
}

type AuthState =
  | {
      status: 'loading'
      user: null
      userPermissions: null
    }
  | {
      status: 'authenticated'
      user: UserFragmentFragment
      userPermissions: (RolePermission | null)[]
    }
  | { status: 'unauthenticated'; user: null; userPermissions: null }

export type AuthContext = AuthState & {
  login: (data: { email: string; password: string }) => Promise<void>
  logout: () => Promise<void>
  initializeAuth: () => Promise<AuthState>
}

const AuthContext = createContext<AuthContext | null>(null)

const initialState: AuthState = {
  status: 'loading',
  user: null,
  userPermissions: null,
}

export default function AuthProvider({ children }: AuthProviderProps) {
  const [state, setState] = useState(initialState)
  const queryClient = useQueryClient()
  const loginMutation = useLoginMutation()
  const logoutMutation = useLogoutMutation()

  const initializeAuth: AuthContext['initializeAuth'] =
    useCallback(async () => {
      try {
        const accessToken = Storage.get('accessToken', z.string())
        if (!accessToken) throw new Error()

        const { me, rolePermissions } = await queryClient.fetchQuery(
          currentUserQueryOptions,
        )

        if (!me) throw new Error()

        const authenticatedState: AuthState = {
          status: 'authenticated',
          user: me,
          userPermissions: rolePermissions ?? [],
        }

        setState(authenticatedState)
        return authenticatedState
      } catch {
        Storage.remove('accessToken')
        Storage.remove('refreshToken')
        const unauthenticatedState: AuthState = {
          status: 'unauthenticated',
          user: null,
          userPermissions: null,
        }
        setState(unauthenticatedState)
        return unauthenticatedState
      }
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

        const { rolePermissions } = await queryClient.fetchQuery(
          userPermissionsQueryOptions,
        )

        setState(prev => ({
          ...prev,
          status: 'authenticated',
          user,
          userPermissions: rolePermissions ?? [],
        }))
      } catch {
        Storage.remove('accessToken')
        Storage.remove('refreshToken')
        setState(prev => ({
          ...prev,
          status: 'unauthenticated',
          user: null,
          userPermissions: null,
        }))
      }
    },
    [loginMutation, queryClient],
  )

  const logout: AuthContext['logout'] = useCallback(async () => {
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
        userPermissions: null,
      }))
    }
  }, [queryClient, logoutMutation])

  const value = useMemo(
    () => ({ ...state, login, logout, initializeAuth }),
    [state, login, logout, initializeAuth],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)

  if (!context) throw new Error('useAuth must be used within a AuthProvider')

  return context
}
