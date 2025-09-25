import { gql } from 'graphql-request'

import { USER_FRAGMENT } from './fragments'

export const GET_CURRENT_USER = gql`
  ${USER_FRAGMENT}
  query Me($filter: RolePermissionsFilterInput!) {
    me {
      ...UserFragment
    }
  }
`
