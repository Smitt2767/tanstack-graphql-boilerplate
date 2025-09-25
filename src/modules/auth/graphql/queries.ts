import { gql } from 'graphql-request'

import { USER_FRAGMENT } from './fragments'

export const GET_CURRENT_USER = gql`
  ${USER_FRAGMENT}
  query Me($filter: RolePermissionsFilterInput!) {
    me {
      ...UserFragment
    }
    rolePermissions(filter: $filter) {
      config
      id
      key
      name
      type
    }
  }
`

export const GET_ROLE_PERMISSIONS = gql`
  query RolePermissions($filter: RolePermissionsFilterInput!) {
    rolePermissions(filter: $filter) {
      config
      id
      key
      name
      type
    }
  }
`
