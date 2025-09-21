import { gql } from 'graphql-request'

import { USER_FRAGMENT } from './fragments'

export const GET_CURRENT_USER = gql`
  ${USER_FRAGMENT}
  query GetCurrentUser {
    getCurrentUser {
      ...UserFragment
    }
  }
`

export const REFRESH_TOKEN = gql`
  query RefreshToken($data: RefreshTokenInput!) {
    refreshToken(data: $data) {
      token
    }
  }
`
