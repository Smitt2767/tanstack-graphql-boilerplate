import { gql } from 'graphql-request';

export const ADMINS = gql`
  query Admins($filter: AdminsFilterInput, $sort: [AdminsSortInput]) {
    admins(filter: $filter, sort: $sort) {
      count
      data {
        id
        firstName
        lastName
        email
        profileImage
      }
    }
  }
`;
