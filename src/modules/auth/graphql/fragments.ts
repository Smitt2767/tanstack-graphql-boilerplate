import { gql } from 'graphql-request'

export const USER_FRAGMENT = gql`
  fragment UserFragment on User {
    id
    firstName
    email
    lastName
    name
    profileImage
  }
`
