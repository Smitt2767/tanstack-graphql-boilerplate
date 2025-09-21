import { gql } from 'graphql-request'

export const LOGIN_WITH_EMAIL_AND_PASSWORD = gql`
  mutation EmailPasswordLogIn($data: EmailPasswordLogInData!) {
    emailPasswordLogIn(data: $data) {
      data {
        token
        refreshToken
      }
    }
  }
`
