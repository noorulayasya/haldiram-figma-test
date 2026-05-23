import { gql } from "@apollo/client";

export const CREATE_CONTACT_ENTRY = gql`
  mutation CreateContactEntry($metaobject: MetaobjectCreateInput!) {
    metaobjectCreate(metaobject: $metaobject) {
      metaobject {
        id
        type
        fields {
          key
          value
        }
      }
      userErrors {
        field
        message
      }
    }
  }
`;
