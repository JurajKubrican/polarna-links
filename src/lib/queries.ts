import { gql } from "@apollo/client";

export const GET_LINKS = gql`
  query GetLinks {
    links {
      documentId
      emoji
      label
      url
    }
  }
`;
