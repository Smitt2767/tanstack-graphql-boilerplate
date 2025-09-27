import { gql } from 'graphql-request';

import { USER_FRAGMENT } from './fragments';

export const LOGIN = gql`
  ${USER_FRAGMENT}
  mutation LoginAdminUser($data: LoginUserInput!) {
    loginAdminUser(data: $data) {
      data {
        ...UserFragment
      }
      message
      accessToken
      refreshToken
    }
  }
`;

export const LOGOUT = gql`
  mutation LogoutAdminUser {
    logoutAdminUser {
      message
    }
  }
`;

export const REFRESH_TOKEN = gql`
  mutation RefreshToken($data: RefreshTokenInput!) {
    refreshToken(data: $data) {
      accessToken
    }
  }
`;

export const FORGOT_PASSWORD = gql`
  mutation ForgotPasswordAdmin($data: ForgotPasswordInput!) {
    forgotPasswordAdmin(data: $data) {
      message
    }
  }
`;
