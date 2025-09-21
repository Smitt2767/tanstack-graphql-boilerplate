import { gql } from 'graphql-request'

import { USER_FRAGMENT } from './fragments'

export const LOGIN = gql`
  ${USER_FRAGMENT}
  mutation EmailPasswordLogIn($data: EmailPasswordLogInData!) {
    emailPasswordLogIn(data: $data) {
      data {
        token
        refreshToken
        user {
          ...UserFragment
        }
      }
    }
  }
`

export const LOGOUT = gql`
  mutation Logout {
    logout {
      message
    }
  }
`
