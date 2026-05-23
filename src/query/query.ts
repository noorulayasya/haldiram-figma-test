import { gql } from "@apollo/client";

const FOOTER_MENU = gql`
  query FooterData {
    menu(handle: "footer") {
      title
      items {
        title
        url
        items {
          title
          url
        }
      }
    }

    metaobjects(type: "social_icons", first: 10) {
      nodes {
        id
        fields {
          key
          value
          reference {
            ... on MediaImage {
              image {
                url
                altText
              }
            }
          }
        }
      }
    }
  }
`;

const FOOTER_CONTENT = gql`
  query {
    footer: shop {
      text: metafield(namespace: "custom", key: "footer_desc") {
        value
      }
      enabled: metafield(namespace: "custom", key: "show_footer_toggle") {
        value
      }
    }
  }
`;

const NEWSLETTER = gql`
  query FooterNewsletter {
    metaobjects(type: "newsletter", first: 1) {
      nodes {
        title: field(key: "title") {
          value
        }

        description: field(key: "description") {
          value
        }

        logo: field(key: "logo") {
          reference {
            ... on MediaImage {
              image {
                url
                altText
                width
                height
              }
            }
          }
        }
      }
    }
  }
`;

const HEADER_QUERY = gql`
  query HeaderMenu {
    menu(handle: "header-menu") {
      items {
        title
        url
        resourceId
        type
        items {
          title
          url
          resourceId
          type
          items {
            title
            url
            resourceId
            type
          }
        }
      }
    }
    bottomLinks: menu(handle: "header-bottom-links") {
      items {
        title
        url
        resourceId
        type
      }
    }
    startAGift: menu(handle: "start-a-gift") {
      title
      items {
        title
        url
        resourceId
        type
      }
    }
  }
`;

const COLLECTION_IMAGE_QUERY_BY_IDS = gql`
  query CollectionsByIds($ids: [ID!]!) {
    nodes(ids: $ids) {
      ... on Collection {
        id
        title
        handle
        image {
          url
          altText
        }
      }
    }
  }
`;

const COLLECTION_IMAGE_QUERY_BY_HANDLE = gql`
  query CollectionByHandle($handle: String!) {
    collection(handle: $handle) {
      id
      title
      handle
      image {
        url
        altText
      }
    }
  }
`;

const GLOBAL_PRODUCT_SEARCH = gql`
  query GlobalProductSearch(
    $titleSearch: String!
    $descSearch: String!
    $first: Int = 50
  ) {
    productsByTitle: products(first: $first, query: $titleSearch) {
      nodes {
        id
        title
        description
        handle

        collections(first: 10) {
          nodes {
            handle
            title
          }
        }

        gstTaxClass: metafield(namespace: "custom", key: "gst_tax_class") {
          value
        }

        featuredImage {
          url
          altText
        }

        priceRange {
          minVariantPrice {
            amount
            currencyCode
          }
        }

        variants(first: 10) {
          nodes {
            id
            title
            availableForSale
            quantityAvailable
            selectedOptions {
              name
              value
            }
            price {
              amount
              currencyCode
            }
            compareAtPrice {
              amount
              currencyCode
            }
          }
        }

        rating: metafield(namespace: "reviews", key: "rating") {
          value
        }

        ratingCount: metafield(namespace: "reviews", key: "rating_count") {
          value
        }
      }
    }

    productsByDescription: products(first: $first, query: $descSearch) {
      nodes {
        id
        title
        description
        handle
        collections(first: 10) {
          nodes {
            handle
            title
          }
        }
        gstTaxClass: metafield(namespace: "custom", key: "gst_tax_class") {
          value
        }

        featuredImage {
          url
          altText
        }

        priceRange {
          minVariantPrice {
            amount
            currencyCode
          }
        }

        variants(first: 10) {
          nodes {
            id
            title
            availableForSale
            quantityAvailable
            selectedOptions {
              name
              value
            }
            price {
              amount
              currencyCode
            }
            compareAtPrice {
              amount
              currencyCode
            }
          }
        }

        rating: metafield(namespace: "reviews", key: "rating") {
          value
        }

        ratingCount: metafield(namespace: "reviews", key: "rating_count") {
          value
        }
      }
    }
  }
`;

const SEARCH_BEST_SELLING_HAMPERS = gql`
  query BestSellingHampers {
    collection(handle: "bestselling-hampers") {
      title
      handle
      image {
        url
        altText
      }

      products(first: 12) {
        nodes {
          id
          title
          handle

          media(first: 10) {
            edges {
              node {
                mediaContentType
                ... on MediaImage {
                  id
                  image {
                    url
                  }
                }
                ... on Video {
                  id
                  previewImage {
                    url
                    altText
                  }
                  sources {
                    url
                    mimeType
                    format
                  }
                }
              }
            }
          }

          gstTaxClass: metafield(namespace: "custom", key: "gst_tax_class") {
            value
          }

          featuredImage {
            url
          }

          priceRange {
            minVariantPrice {
              amount
              currencyCode
            }
          }
          variants(first: 10) {
            nodes {
              id
              title
              availableForSale
              quantityAvailable
              selectedOptions {
                name
                value
              }
              price {
                amount
                currencyCode
              }
              compareAtPrice {
                amount
                currencyCode
              }
              metafield(namespace: "custom", key: "product_images") {
                references(first: 10) {
                  edges {
                    node {
                      ... on MediaImage {
                        image {
                          url
                        }
                      }
                    }
                  }
                }
              }
            }
          }

          items_included_tab: metafield(
            namespace: "custom"
            key: "items_included_tab"
          ) {
            references(first: 20) {
              nodes {
                ... on Metaobject {
                  id
                  title: field(key: "title") {
                    value
                  }
                  weight: field(key: "weight") {
                    value
                  }
                  icon: field(key: "icon") {
                    reference {
                      ... on MediaImage {
                        image {
                          url
                          altText
                        }
                      }
                    }
                  }
                  priority: field(key: "priority") {
                    value
                  }
                }
              }
            }
          }
          rating: metafield(namespace: "reviews", key: "rating") {
            value
          }

          ratingCount: metafield(namespace: "reviews", key: "rating_count") {
            value
          }
        }
      }
    }
    shop {
      seeAllBestsellers: metafield(
        namespace: "homepage"
        key: "bestselling_hampers_label"
      ) {
        value
      }
    }
  }
`;

const OUR_BEST_SELLERS = gql`
  query BestSellers {
    collection(handle: "bestsellers") {
      id
      title
      handle

      products(first: 8) {
        nodes {
          id
          title
          handle

          media(first: 10) {
            edges {
              node {
                mediaContentType
                ... on MediaImage {
                  id
                  image {
                    url
                  }
                }
                ... on Video {
                  id
                  previewImage {
                    url
                    altText
                  }
                  sources {
                    url
                    mimeType
                    format
                  }
                }
              }
            }
          }

          collections(first: 3) {
            nodes {
              id
              title
              handle
            }
          }

          featuredImage {
            url
            altText
          }

          gstTaxClass: metafield(namespace: "custom", key: "gst_tax_class") {
            value
          }

          priceRange {
            minVariantPrice {
              amount
              currencyCode
            }
          }

          compareAtPriceRange {
            minVariantPrice {
              amount
            }
          }

          variants(first: 10) {
            nodes {
              id
              title
              selectedOptions {
                name
                value
              }
              price {
                amount
              }
              compareAtPrice {
                amount
              }
              availableForSale
              quantityAvailable
            }
          }

          items_included_tab: metafield(
            namespace: "custom"
            key: "items_included_tab"
          ) {
            references(first: 20) {
              nodes {
                ... on Metaobject {
                  id
                  title: field(key: "title") {
                    value
                  }
                  weight: field(key: "weight") {
                    value
                  }
                  icon: field(key: "icon") {
                    reference {
                      ... on MediaImage {
                        image {
                          url
                          altText
                        }
                      }
                    }
                  }
                  priority: field(key: "priority") {
                    value
                  }
                }
              }
            }
          }
        }
      }
    }
    shop {
      seeAllProducts: metafield(
        namespace: "homepage"
        key: "our_bestsellers_label"
      ) {
        value
      }
    }
  }
`;

const GIFTING_FEATURE = gql`
  query GetGiftingFeatures {
    metaobjects(type: "gifting_feature", first: 20) {
      nodes {
        id
        handle
        fields {
          key
          value
          reference {
            ... on MediaImage {
              image {
                url
                altText
                width
                height
              }
            }
          }
        }
      }
    }
  }
`;

const HEADER_ANNOUNCEMENT_BAR = gql`
  query HeaderAnnouncementBar {
    metaobjects(type: "announcement_bar", first: 1) {
      nodes {
        icon: field(key: "icon") {
          reference {
            ... on MediaImage {
              image {
                url
                altText
              }
            }
          }
        }

        email: field(key: "email") {
          value
        }

        email_link: field(key: "email_link") {
          value
        }

        contact: field(key: "contact") {
          value
        }

        contact_link: field(key: "contact_link") {
          value
        }
      }
    }
  }
`;

const HEADER_ANNOUNCEMENT_BAR_MESSAGES = gql`
  query AnnouncementMessages {
    metaobjects(type: "announcement_message", first: 20) {
      nodes {
        message: field(key: "message") {
          value
        }
        placement: field(key: "placement") {
          value
        }
      }
    }
  }
`;

const CUSTOMER_CREATE_MUTATION = `
mutation customerCreate($input: CustomerCreateInput!) {
  customerCreate(input: $input) {
    customer {
      id
      email
      acceptsMarketing
    }
    customerUserErrors {
      field
      message
    }
  }
}
`;
const PRODUCTS_TABS = gql`
  query ProductTabs($handle: String!) {
    product(handle: $handle) {
      metafield(namespace: "custom", key: "product_tabs") {
        references(first: 10) {
          nodes {
            ... on Metaobject {
              id

              anchor_id: field(key: "anchor_id") {
                value
              }

              tab_key: field(key: "key") {
                value
              }

              label: field(key: "label") {
                value
              }

              order: field(key: "order") {
                value
              }
            }
          }
        }
      }
    }
  }
`;

const PDP_SECTIONS_DATA = gql`
  query getProductByHandle($handle: String!) {
    productByHandle(handle: $handle) {
      id
      title
      descriptionHtml
      collections(first: 20) {
        nodes {
          id
          title
          handle
        }
      }
      shortDescription: metafield(
        namespace: "custom"
        key: "short_description"
      ) {
        value
      }
      availableForSale
      gstTaxClass: metafield(namespace: "custom", key: "gst_tax_class") {
        value
      }
      selectedThalis: metafield(
        namespace: "custom"
        key: "wish_to_add_pooja_thali"
      ) {
        references(first: 10) {
          nodes {
            ... on Metaobject {
              id
              title: field(key: "title") {
                value
              }
              price: field(key: "price") {
                value
              }
              order: field(key: "order") {
                value
              }
            }
          }
        }
      }
      media(first: 10) {
        edges {
          node {
            mediaContentType
            ... on MediaImage {
              id
              image {
                url
              }
            }
            ... on Video {
              id
              previewImage {
                url
                altText
              }
              sources {
                url
                mimeType
                format
              }
            }
          }
        }
      }
      variants(first: 10) {
        edges {
          node {
            id
            title
            selectedOptions {
              name
              value
            }
            compareAtPrice {
              amount
              currencyCode
            }
            price {
              amount
              currencyCode
            }
            availableForSale
            quantityAvailable
            offerNote: metafield(namespace: "custom", key: "offer_note") {
              value
              type
            }
            metafield(namespace: "custom", key: "product_images") {
              references(first: 10) {
                edges {
                  node {
                    ... on MediaImage {
                      image {
                        url
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
`;

const PDP_SECTIONS_PRODUCT_BY_HANDLE_DATA = gql`
  query getProductMetafieldsByHandle($handle: String!) {
    productByHandle(handle: $handle) {
      shortDescription: metafield(
        namespace: "custom"
        key: "short_description"
      ) {
        value
      }
      showPdpBanner: metafield(namespace: "custom", key: "show_pdp_banner") {
        value
        type
      }
      banner_data: metafield(namespace: "custom", key: "banner_data") {
        reference {
          ... on Metaobject {
            id
            title: field(key: "title") {
              value
            }
            description: field(key: "description") {
              value
            }
            cta_title: field(key: "cta_title") {
              value
            }
            cta_link: field(key: "cta_link") {
              value
            }

            desktopMedia: field(key: "desktop_media") {
              reference {
                __typename
                ... on MediaImage {
                  image {
                    url
                    altText
                  }
                }
                ... on Video {
                  previewImage {
                    url
                  }
                  sources {
                    url
                    mimeType
                  }
                }
              }
            }
            mobileMedia: field(key: "mobile_media") {
              reference {
                __typename
                ... on MediaImage {
                  image {
                    url
                    altText
                  }
                }
                ... on Video {
                  previewImage {
                    url
                  }
                  sources {
                    url
                    mimeType
                  }
                }
              }
            }
          }
        }
      }
      delivery_tab: metafield(namespace: "custom", key: "delivery_tab") {
        references(first: 20) {
          nodes {
            ... on Metaobject {
              id
              title: field(key: "title") {
                value
              }
              value: field(key: "value") {
                value
              }
              description: field(key: "description") {
                value
              }
              icon: field(key: "icon") {
                reference {
                  ... on MediaImage {
                    image {
                      url
                      altText
                    }
                  }
                }
              }
              priority: field(key: "priority") {
                value
              }
            }
          }
        }
      }

      detail_tab: metafield(namespace: "custom", key: "detail_tab") {
        references(first: 20) {
          nodes {
            ... on Metaobject {
              id
              title: field(key: "title") {
                value
              }
              value: field(key: "value") {
                value
              }
              description: field(key: "description") {
                value
              }
              icon: field(key: "icon") {
                reference {
                  ... on MediaImage {
                    image {
                      url
                      altText
                    }
                  }
                }
              }
              priority: field(key: "priority") {
                value
              }
            }
          }
        }
      }
      items_included_tab: metafield(
        namespace: "custom"
        key: "items_included_tab"
      ) {
        references(first: 20) {
          nodes {
            ... on Metaobject {
              id
              title: field(key: "title") {
                value
              }
              weight: field(key: "weight") {
                value
              }
              icon: field(key: "icon") {
                reference {
                  ... on MediaImage {
                    image {
                      url
                      altText
                    }
                  }
                }
              }
              priority: field(key: "priority") {
                value
              }
            }
          }
        }
      }
      product_tabs: metafield(namespace: "custom", key: "product_tabs") {
        references(first: 20) {
          nodes {
            ... on Metaobject {
              id
              type
              fields {
                key
                value
              }
            }
          }
        }
      }

      serviceablePincodes: metafield(
        namespace: "custom"
        key: "serviceable_pincodes"
      ) {
        type
        reference {
          ... on GenericFile {
            id
            url
            mimeType
          }
        }
      }
    }
    shop {
      pincodeSuccessMsg: metafield(
        namespace: "custom"
        key: "pincode_success_message"
      ) {
        value
      }
      pincodeErrorMsg: metafield(
        namespace: "custom"
        key: "pincode_error_message"
      ) {
        value
      }
    }
    cardTypes: metaobjects(type: "card_types", first: 10) {
      nodes {
        id
        title: field(key: "title") {
          value
        }
      }
    }
    poojaThaliList: metaobjects(type: "pooja_thali", first: 10) {
      nodes {
        id
        title: field(key: "title") {
          value
        }
        price: field(key: "price") {
          value
        }
        order: field(key: "order") {
          value
        }
      }
    }
  }
`;

const PDP_PAGE_DATA = gql`
  query getPdpPageData($handle: String!) {
    productTabs: product(handle: $handle) {
      metafield(namespace: "custom", key: "product_tabs") {
        references(first: 20) {
          nodes {
            ... on Metaobject {
              id
              anchor_id: field(key: "anchor_id") {
                value
              }
              tab_key: field(key: "key") {
                value
              }
              label: field(key: "label") {
                value
              }
              order: field(key: "order") {
                value
              }
            }
          }
        }
      }
    }
    productByHandle(handle: $handle) {
      id
      title
      descriptionHtml
      collections(first: 20) {
        nodes {
          id
          title
          handle
        }
      }
      shortDescription: metafield(
        namespace: "custom"
        key: "short_description"
      ) {
        value
      }
      availableForSale
      gstTaxClass: metafield(namespace: "custom", key: "gst_tax_class") {
        value
      }
      selectedThalis: metafield(
        namespace: "custom"
        key: "wish_to_add_pooja_thali"
      ) {
        references(first: 10) {
          nodes {
            ... on Metaobject {
              id
              title: field(key: "title") {
                value
              }
              price: field(key: "price") {
                value
              }
              order: field(key: "order") {
                value
              }
            }
          }
        }
      }
      media(first: 10) {
        edges {
          node {
            mediaContentType
            ... on MediaImage {
              id
              image {
                url
              }
            }
            ... on Video {
              id
              previewImage {
                url
                altText
              }
              sources {
                url
                mimeType
                format
              }
            }
          }
        }
      }
      variants(first: 10) {
        edges {
          node {
            id
            title
            selectedOptions {
              name
              value
            }
            compareAtPrice {
              amount
              currencyCode
            }
            price {
              amount
              currencyCode
            }
            availableForSale
            quantityAvailable
            offerNote: metafield(namespace: "custom", key: "offer_note") {
              value
              type
            }
            metafield(namespace: "custom", key: "product_images") {
              references(first: 10) {
                edges {
                  node {
                    ... on MediaImage {
                      image {
                        url
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
      showPdpBanner: metafield(namespace: "custom", key: "show_pdp_banner") {
        value
        type
      }
      banner_data: metafield(namespace: "custom", key: "banner_data") {
        reference {
          ... on Metaobject {
            id
            title: field(key: "title") {
              value
            }
            description: field(key: "description") {
              value
            }
            cta_title: field(key: "cta_title") {
              value
            }
            cta_link: field(key: "cta_link") {
              value
            }
            desktopMedia: field(key: "desktop_media") {
              reference {
                __typename
                ... on MediaImage {
                  image {
                    url
                    altText
                  }
                }
                ... on Video {
                  previewImage {
                    url
                  }
                  sources {
                    url
                    mimeType
                  }
                }
              }
            }
            mobileMedia: field(key: "mobile_media") {
              reference {
                __typename
                ... on MediaImage {
                  image {
                    url
                    altText
                  }
                }
                ... on Video {
                  previewImage {
                    url
                  }
                  sources {
                    url
                    mimeType
                  }
                }
              }
            }
          }
        }
      }
      delivery_tab: metafield(namespace: "custom", key: "delivery_tab") {
        references(first: 20) {
          nodes {
            ... on Metaobject {
              id
              title: field(key: "title") {
                value
              }
              value: field(key: "value") {
                value
              }
              description: field(key: "description") {
                value
              }
              icon: field(key: "icon") {
                reference {
                  ... on MediaImage {
                    image {
                      url
                      altText
                    }
                  }
                }
              }
              priority: field(key: "priority") {
                value
              }
            }
          }
        }
      }
      detail_tab: metafield(namespace: "custom", key: "detail_tab") {
        references(first: 20) {
          nodes {
            ... on Metaobject {
              id
              title: field(key: "title") {
                value
              }
              value: field(key: "value") {
                value
              }
              description: field(key: "description") {
                value
              }
              icon: field(key: "icon") {
                reference {
                  ... on MediaImage {
                    image {
                      url
                      altText
                    }
                  }
                }
              }
              priority: field(key: "priority") {
                value
              }
            }
          }
        }
      }
      items_included_tab: metafield(
        namespace: "custom"
        key: "items_included_tab"
      ) {
        references(first: 20) {
          nodes {
            ... on Metaobject {
              id
              title: field(key: "title") {
                value
              }
              weight: field(key: "weight") {
                value
              }
              icon: field(key: "icon") {
                reference {
                  ... on MediaImage {
                    image {
                      url
                      altText
                    }
                  }
                }
              }
              priority: field(key: "priority") {
                value
              }
            }
          }
        }
      }
      product_tabs: metafield(namespace: "custom", key: "product_tabs") {
        references(first: 20) {
          nodes {
            ... on Metaobject {
              id
              type
              fields {
                key
                value
              }
            }
          }
        }
      }
      serviceablePincodes: metafield(
        namespace: "custom"
        key: "serviceable_pincodes"
      ) {
        type
        reference {
          ... on GenericFile {
            id
            url
            mimeType
          }
        }
      }
    }
    shop {
      pincodeSuccessMsg: metafield(
        namespace: "custom"
        key: "pincode_success_message"
      ) {
        value
      }
      pincodeErrorMsg: metafield(
        namespace: "custom"
        key: "pincode_error_message"
      ) {
        value
      }
    }
    cardTypes: metaobjects(type: "card_types", first: 10) {
      nodes {
        id
        title: field(key: "title") {
          value
        }
      }
    }
    poojaThaliList: metaobjects(type: "pooja_thali", first: 10) {
      nodes {
        id
        title: field(key: "title") {
          value
        }
        price: field(key: "price") {
          value
        }
        order: field(key: "order") {
          value
        }
      }
    }
  }
`;

const PDP_SEE_MORE_HAMPERS = gql`
  query RelatedProducts($handle: String!, $first: Int) {
    product(handle: $handle) {
      id
      title

      collections(first: 20) {
        nodes {
          id
          title
          handle

          products(first: $first) {
            nodes {
              id
              handle
              title
              collections(first: 3) {
                nodes {
                  id
                  title
                  handle
                }
              }
              media(first: 10) {
                edges {
                  node {
                    mediaContentType
                    ... on MediaImage {
                      id
                      image {
                        url
                      }
                    }
                    ... on Video {
                      id
                      previewImage {
                        url
                        altText
                      }
                      sources {
                        url
                        mimeType
                        format
                      }
                    }
                  }
                }
              }
              gstTaxClass: metafield(
                namespace: "custom"
                key: "gst_tax_class"
              ) {
                value
              }

              items_included_tab: metafield(
                namespace: "custom"
                key: "items_included_tab"
              ) {
                references(first: 20) {
                  nodes {
                    ... on Metaobject {
                      id
                      title: field(key: "title") {
                        value
                      }
                    }
                  }
                }
              }

              featuredImage {
                url
                altText
              }

              priceRange {
                minVariantPrice {
                  amount
                  currencyCode
                }
                maxVariantPrice {
                  amount
                  currencyCode
                }
              }

              compareAtPriceRange {
                minVariantPrice {
                  amount
                }
              }

              variants(first: 10) {
                nodes {
                  id
                  title
                  selectedOptions {
                    name
                    value
                  }
                  price {
                    amount
                    currencyCode
                  }
                  compareAtPrice {
                    amount
                    currencyCode
                  }
                  availableForSale
                  quantityAvailable
                  metafield(namespace: "custom", key: "product_images") {
                    references(first: 10) {
                      edges {
                        node {
                          ... on MediaImage {
                            image {
                              url
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
    shop {
      seeAllHampers: metafield(
        namespace: "custom"
        key: "see_more_hampers_label"
      ) {
        value
      }
    }
  }
`;

const GET_CART_ITEMS = gql`
  query getCart($cartId: ID!) {
    cart(id: $cartId) {
      id
      totalQuantity
      checkoutUrl
      cost {
        totalAmount {
          amount
          currencyCode
        }
        subtotalAmount {
          amount
          currencyCode
        }
      }

      lines(first: 20) {
        edges {
          node {
            id
            quantity
            attributes {
              key
              value
            }

            cost {
              totalAmount {
                amount
                currencyCode
              }
            }

            merchandise {
              ... on ProductVariant {
                id
                title
                availableForSale
                quantityAvailable

                price {
                  amount
                  currencyCode
                }

                image {
                  url
                  altText
                }

                product {
                  id
                  title
                }
              }
            }
          }
        }
      }
    }
  }
`;

const ADD_TO_CART = gql`
  mutation cartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
    cartLinesAdd(cartId: $cartId, lines: $lines) {
      cart {
        id
        totalQuantity
        checkoutUrl
        cost {
          totalAmount {
            amount
            currencyCode
          }
          subtotalAmount {
            amount
            currencyCode
          }
          totalTaxAmount {
            amount
            currencyCode
          }
        }
        lines(first: 20) {
          edges {
            node {
              id
              quantity
              attributes {
                key
                value
              }
              cost {
                totalAmount {
                  amount
                  currencyCode
                }
              }
              merchandise {
                ... on ProductVariant {
                  id
                  title
                  availableForSale
                  quantityAvailable
                  price {
                    amount
                    currencyCode
                  }
                  image {
                    url
                    altText
                  }
                  product {
                    id
                    title
                    gstTaxClass: metafield(
                      namespace: "custom"
                      key: "gst_tax_class"
                    ) {
                      value
                    }
                  }
                }
              }
            }
          }
        }
      }
      userErrors {
        field
        message
      }
    }
  }
`;

const UPDATE_CART = gql`
  mutation cartLinesUpdate($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
    cartLinesUpdate(cartId: $cartId, lines: $lines) {
      cart {
        id
        totalQuantity
        checkoutUrl
        cost {
          totalAmount {
            amount
            currencyCode
          }
          subtotalAmount {
            amount
            currencyCode
          }
          totalTaxAmount {
            amount
            currencyCode
          }
        }
        lines(first: 20) {
          edges {
            node {
              id
              quantity
              attributes {
                key
                value
              }
              cost {
                totalAmount {
                  amount
                  currencyCode
                }
              }
              merchandise {
                ... on ProductVariant {
                  id
                  title
                  availableForSale
                  quantityAvailable
                  price {
                    amount
                    currencyCode
                  }
                  image {
                    url
                    altText
                  }
                  product {
                    id
                    title
                    gstTaxClass: metafield(
                      namespace: "custom"
                      key: "gst_tax_class"
                    ) {
                      value
                    }
                  }
                }
              }
            }
          }
        }
      }
      userErrors {
        field
        message
      }
    }
  }
`;

const CARTS_RECOMMENDED_PRODUCTS = gql`
  query RecommendedProducts($productId: ID!) {
    productRecommendations(productId: $productId) {
      id
      handle
      title

      featuredImage {
        url
        altText
      }
      collections(first: 3) {
        nodes {
          id
          title
          handle
        }
      }

      gstTaxClass: metafield(namespace: "custom", key: "gst_tax_class") {
        value
      }

      priceRange {
        minVariantPrice {
          amount
          currencyCode
        }
      }
      variants(first: 10) {
        nodes {
          id
          title
          availableForSale
          quantityAvailable
          selectedOptions {
            name
            value
          }
          price {
            amount
            currencyCode
          }
          compareAtPrice {
            amount
            currencyCode
          }
          metafield(namespace: "custom", key: "product_images") {
            references(first: 10) {
              edges {
                node {
                  ... on MediaImage {
                    image {
                      url
                    }
                  }
                }
              }
            }
          }
        }
      }
      rating: metafield(namespace: "reviews", key: "rating") {
        value
      }

      ratingCount: metafield(namespace: "reviews", key: "rating_count") {
        value
      }
    }
  }
`;

const REMOVE_CART_ITEM = gql`
  mutation cartLinesRemove($cartId: ID!, $lineIds: [ID!]!) {
    cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
      cart {
        id
        totalQuantity
        checkoutUrl
        cost {
          totalAmount {
            amount
            currencyCode
          }
          subtotalAmount {
            amount
            currencyCode
          }
          totalTaxAmount {
            amount
            currencyCode
          }
        }
        lines(first: 20) {
          edges {
            node {
              id
              quantity
              attributes {
                key
                value
              }
              cost {
                totalAmount {
                  amount
                  currencyCode
                }
              }
              merchandise {
                ... on ProductVariant {
                  id
                  title
                  availableForSale
                  quantityAvailable
                  price {
                    amount
                    currencyCode
                  }
                  image {
                    url
                    altText
                  }
                  product {
                    id
                    title
                    gstTaxClass: metafield(
                      namespace: "custom"
                      key: "gst_tax_class"
                    ) {
                      value
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
`;

const CREATE_CART = gql`
  mutation cartCreate($lines: [CartLineInput!]) {
    cartCreate(input: { lines: $lines }) {
      cart {
        id
        totalQuantity
        checkoutUrl
        cost {
          totalAmount {
            amount
            currencyCode
          }
          subtotalAmount {
            amount
            currencyCode
          }
          totalTaxAmount {
            amount
            currencyCode
          }
        }
        lines(first: 20) {
          edges {
            node {
              id
              quantity
              attributes {
                key
                value
              }
              cost {
                totalAmount {
                  amount
                  currencyCode
                }
              }
              merchandise {
                ... on ProductVariant {
                  id
                  title
                  availableForSale
                  quantityAvailable
                  price {
                    amount
                    currencyCode
                  }
                  image {
                    url
                    altText
                  }
                  product {
                    id
                    title
                    gstTaxClass: metafield(
                      namespace: "custom"
                      key: "gst_tax_class"
                    ) {
                      value
                    }
                  }
                }
              }
            }
          }
        }
      }
      userErrors {
        message
      }
    }
  }
`;

// const PLP_FILTERS = gql`
//   query CollectionPriceFilter($handle: String!) {
//     collection(handle: $handle) {
//       handle
//       products(first: 250) {
//         filters {
//           id
//           label
//           type
//           values {
//             id
//             label
//             count
//             input
//           }
//         }
//         nodes {
//           title
//           priceRange {
//             minVariantPrice {
//               amount
//               currencyCode
//             }
//             maxVariantPrice {
//               amount
//               currencyCode
//             }
//           }
//         }
//       }
//     }
//   }
// `;

const PLP_QUERY = gql`
  query PLP(
    $handle: String!
    $filters: [ProductFilter!]
    $first: Int = 250
    $after: String
    $sortKey: ProductCollectionSortKeys
    $reverse: Boolean
  ) {
    collection(handle: $handle) {
      title
      handle

      metafield(namespace: "custom", key: "parent_category") {
        reference {
          ... on Collection {
            title
            handle
          }
        }
      }

      products(
        first: $first
        after: $after
        filters: $filters
        sortKey: $sortKey
        reverse: $reverse
      ) {
        filters {
          id
          label
          type
          values {
            id
            label
            count
            input
          }
        }

        pageInfo {
          hasNextPage
          endCursor
        }

        nodes {
          id
          title
          handle
          #tags

          media(first: 10) {
            edges {
              node {
                mediaContentType
                ... on MediaImage {
                  id
                  image {
                    url
                  }
                }
                ... on Video {
                  id
                  previewImage {
                    url
                    altText
                  }
                  sources {
                    url
                    mimeType
                    format
                  }
                }
              }
            }
          }

          gstTaxClass: metafield(namespace: "custom", key: "gst_tax_class") {
            value
          }

          featuredImage {
            url
          }

          priceRange {
            minVariantPrice {
              amount
              currencyCode
            }
          }

          compareAtPriceRange {
            maxVariantPrice {
              amount
            }
          }
          variants(first: 10) {
            nodes {
              id
              title
              availableForSale
              quantityAvailable
              price {
                amount
                currencyCode
              }
              selectedOptions {
                name
                value
              }
              metafield(namespace: "custom", key: "product_images") {
                references(first: 10) {
                  edges {
                    node {
                      ... on MediaImage {
                        image {
                          url
                        }
                      }
                    }
                  }
                }
              }
            }
          }
          items_included_tab: metafield(
            namespace: "custom"
            key: "items_included_tab"
          ) {
            references(first: 20) {
              nodes {
                ... on Metaobject {
                  id
                  title: field(key: "title") {
                    value
                  }
                }
              }
            }
          }

          rating: metafield(namespace: "reviews", key: "rating") {
            value
          }

          ratingCount: metafield(namespace: "reviews", key: "rating_count") {
            value
          }
        }
      }
    }
  }
`;

const GET_PRODUCTS_CATEGORY_QUERY = gql`
  query ProductCategories {
    metaobjects(type: "product_category", first: 20) {
      nodes {
        id
        handle

        label: field(key: "label") {
          value
        }

        family: field(key: "family") {
          value
        }

        readyMade: field(key: "ready_made_hampers") {
          value
        }

        showHome: field(key: "show_on_homepage") {
          value
        }

        showPlp: field(key: "show_on_plp") {
          value
        }

        order: field(key: "order") {
          value
        }

        showReadyMade: field(key: "Show_in_Homepage_Ready_Made_Hampers") {
          value
        }

        collection: field(key: "collection") {
          reference {
            ... on Collection {
              id
              handle
              title
            }
          }
        }

        image: field(key: "image") {
          reference {
            ... on MediaImage {
              image {
                url
                altText
              }
            }
          }
        }

        parent: field(key: "parent") {
          reference {
            ... on Metaobject {
              id
              handle
            }
          }
        }
      }
    }
  }
`;

// Home Page Hero Section
export const GET_HOMEPAGE_HERO_QUERY = gql`
  query HomepageHero {
    metaobjects(type: "homepage_hero", first: 10) {
      nodes {
        id
        handle

        title: field(key: "title") {
          value
        }

        buttonText: field(key: "button_text") {
          value
        }

        buttonLink: field(key: "button_link") {
          value
        }
        desktopMedia: field(key: "desktop_media") {
          reference {
            __typename
            ... on MediaImage {
              image {
                url
                altText
              }
            }
            ... on Video {
              previewImage {
                url
              }
              sources {
                url
                mimeType
              }
            }
          }
        }

        mobileMedia: field(key: "mobile_media") {
          reference {
            __typename
            ... on MediaImage {
              image {
                url
                altText
              }
            }
            ... on Video {
              previewImage {
                url
              }
              sources {
                url
                mimeType
              }
            }
          }
        }
      }
    }
  }
`;

// To get all Dynamic Headings

export const GET_SITE_COPY_QUERY = gql`
  query SiteCopy {
    shop {
      journalTitle: metafield(namespace: "custom", key: "journal_title") {
        value
      }

      storiesLabel: metafield(namespace: "custom", key: "stories_label") {
        value
      }

      ourRecipesLabel: metafield(
        namespace: "custom"
        key: "our_recipes_label"
      ) {
        value
      }

      seeAllLabel: metafield(namespace: "custom", key: "see_all_label") {
        value
      }

      haldiramsJournalLink: metafield(
        namespace: "custom"
        key: "haldirams_journal_link"
      ) {
        value
      }

      readNowLabel: metafield(namespace: "custom", key: "read_now_label") {
        value
      }

      playVideoLabel: metafield(namespace: "custom", key: "play_video_label") {
        value
      }

      journalDescription: metafield(
        namespace: "custom"
        key: "journal_description"
      ) {
        value
      }

      readyMadeHampers: metafield(
        namespace: "homepage"
        key: "ready_made_hampers_label"
      ) {
        value
      }

      discoverRange: metafield(
        namespace: "custom"
        key: "discover_our_range_of_handpicked_haldiram_s_hampers"
      ) {
        value
      }
      accountInvited: metafield(namespace: "custom", key: "account_invited") {
        value
      }

      seeAllHampers: metafield(
        namespace: "custom"
        key: "home_page_see_all_hampers"
      ) {
        value
      }

      seeAllHampersLink: metafield(
        namespace: "custom"
        key: "home_page_see_all_hampers_link"
      ) {
        value
      }

      giftWithHaldiram: metafield(
        namespace: "home"
        key: "gift_with_haldiram"
      ) {
        value
      }

      homePageGiftingFeatureHeading: metafield(
        namespace: "custom"
        key: "home_page_gifting_feature_heading"
      ) {
        value
      }

      homePageGiftingFeatureSubHeading: metafield(
        namespace: "custom"
        key: "custom_home_page_gifting_feature_sub_heading"
      ) {
        value
      }

      homePageGiftingFeatureCtaText: metafield(
        namespace: "custom"
        key: "custom_custom_home_page_gifting_feature_sub_cta_text"
      ) {
        value
      }

      homePageGiftingFeatureCtaUrl: metafield(
        namespace: "custom"
        key: "custom_custom_custom_home_page_gifting_feature_sub_cta_url"
      ) {
        value
      }

      homepageOurBestsellersHeading: metafield(
        namespace: "custom"
        key: "homepage_our_bestsellers_heading"
      ) {
        value
      }

      seeAllProductsLabel: metafield(
        namespace: "home"
        key: "see_all_products_label"
      ) {
        value
      }

      seeAllProductsUrl: metafield(
        namespace: "home"
        key: "see_all_products_url"
      ) {
        value
      }

      newAtHaldirams: metafield(namespace: "home", key: "new_at_haldirams") {
        value
      }

      bestsellingHampersHeading: metafield(
        namespace: "custom"
        key: "bestselling_hampers_heading"
      ) {
        value
      }

      bestsellingHampersLink: metafield(
        namespace: "custom"
        key: "bestselling_hampers_link"
      ) {
        value
      }

      bestSellingHampersLabel: metafield(
        namespace: "custom"
        key: "best_selling_hampers_label"
      ) {
        value
      }

      continueReadingTitle: metafield(
        namespace: "custom"
        key: "continue_reading_label"
      ) {
        value
      }

      pincodePlaceholder: metafield(
        namespace: "custom"
        key: "pincode_placeholder"
      ) {
        value
      }

      deliveryHeading: metafield(namespace: "custom", key: "deliver_heading") {
        value
      }

      checkButton: metafield(namespace: "custom", key: "check_button") {
        value
      }

      checkingButton: metafield(namespace: "custom", key: "checking_button") {
        value
      }

      emailPlaceholder: metafield(
        namespace: "custom"
        key: "email_placeholder"
      ) {
        value
      }
      seeMoreHampersHeading: metafield(
        namespace: "custom"
        key: "see_more_hampers_heading"
      ) {
        value
      }
      corporateName: metafield(namespace: "custom", key: "corporate_name") {
        value
      }
      officeLabel: metafield(namespace: "custom", key: "office_label") {
        value
      }
    }
  }
`;

// export const GET_SITE_COPY_QUERY = gql`
//   query SiteCopy {
//     shop {
//       journalTitle: metafield(namespace: "custom", key: "journal_title") {
//         value
//       }

//       storiesLabel: metafield(namespace: "custom", key: "stories_label") {
//         value
//       }

//       ourRecipesLabel: metafield(
//         namespace: "custom"
//         key: "our_recipes_label"
//       ) {
//       ourRecipesLabel: metafield(
//         namespace: "custom"
//         key: "our_recipes_label"
//       ) {
//         value
//       }

//       seeAllLabel: metafield(namespace: "custom", key: "see_all_label") {
//         value
//       }

//       haldiramsJournalLink: metafield(
//         namespace: "custom"
//         key: "haldirams_journal_link"
//       ) {
//       haldiramsJournalLink: metafield(
//         namespace: "custom"
//         key: "haldirams_journal_link"
//       ) {
//         value
//       }

//       readNowLabel: metafield(namespace: "custom", key: "read_now_label") {
//         value
//       }

//       playVideoLabel: metafield(namespace: "custom", key: "play_video_label") {
//         value
//       }

//       journalDescription: metafield(
//         namespace: "custom"
//         key: "journal_description"
//       ) {
//       journalDescription: metafield(
//         namespace: "custom"
//         key: "journal_description"
//       ) {
//         value
//       }

//       readyMadeHampers: metafield(
//         namespace: "homepage"
//         key: "ready_made_hampers_label"
//       ) {
//         value
//       }

//       discoverRange: metafield(
//         namespace: "custom"
//         key: "discover_our_range_of_handpicked_haldiram_s_hampers"
//       ) {
//         value
//       }

//       seeAllHampers: metafield(
//         namespace: "custom"
//         key: "home_page_see_all_hampers"
//       ) {
//         value
//       }

//       seeAllHampersLink: metafield(
//         namespace: "custom"
//         key: "home_page_see_all_hampers_link"
//       ) {
//         value
//       }

//       giftWithHaldiram: metafield(
//         namespace: "home"
//         key: "gift_with_haldiram"
//       ) {
//         value
//       }

//       homePageGiftingFeatureHeading: metafield(
//         namespace: "custom"
//         key: "home_page_gifting_feature_heading"
//       ) {
//         value
//       }

//       homePageGiftingFeatureSubHeading: metafield(
//         namespace: "custom"
//         key: "custom_home_page_gifting_feature_sub_heading"
//       ) {
//         value
//       }

//       homePageGiftingFeatureCtaText: metafield(
//         namespace: "custom"
//         key: "custom_custom_home_page_gifting_feature_sub_cta_text"
//       ) {
//         value
//       }

//       homePageGiftingFeatureCtaUrl: metafield(
//         namespace: "custom"
//         key: "custom_custom_custom_home_page_gifting_feature_sub_cta_url"
//       ) {
//         value
//       }

//       homepageOurBestsellersHeading: metafield(
//         namespace: "custom"
//         key: "homepage_our_bestsellers_heading"
//       ) {
//         value
//       }

//       seeAllProductsLabel: metafield(
//         namespace: "home"
//         key: "see_all_products_label"
//       ) {
//         value
//       }

//       seeAllProductsUrl: metafield(
//         namespace: "home"
//         key: "see_all_products_url"
//       ) {
//         value
//       }

//       newAtHaldirams: metafield(namespace: "home", key: "new_at_haldirams") {
//         value
//       }

//       bestsellingHampersHeading: metafield(
//         namespace: "custom"
//         key: "bestselling_hampers_heading"
//       ) {
//         value
//       }

//       bestsellingHampersLink: metafield(
//         namespace: "custom"
//         key: "bestselling_hampers_link"
//       ) {
//         value
//       }

//       bestSellingHampersLabel: metafield(
//         namespace: "custom"
//         key: "best_selling_hampers_label"
//       ) {
//         value
//       }
//       continueReadingTitle: metafield(
//         namespace: "custom"
//         key: "continue_reading_label"
//       ) {
//         value
//       }
//       pincodePlaceholder: metafield(
//         namespace: "custom"
//         key: "pincode_placeholder"
//       ) {
//         value
//       }
//       deliveryHeading: metafield(namespace: "custom", key: "deliver_heading") {
//         value
//       }
//       checkButton: metafield(namespace: "custom", key: "check_button") {
//         value
//       }
//       checkingButton: metafield(namespace: "custom", key: "checking_button") {
//         value
//       }
//       emailPlaceholder: metafield(
//         namespace: "custom"
//         key: "email_placeholder"
//       ) {
//         value
//       }
//     }
//   }
// `;

export const GET_GIFTING_TABS = gql`
  query GiftingTabs {
    metaobjects(type: "gifting_tab", first: 20) {
      nodes {
        id

        label: field(key: "label") {
          value
        }

        order: field(key: "order") {
          value
        }
      }
    }
  }
`;

const GET_GIFTING_CARDS = gql`
  query GiftingCards {
    metaobjects(type: "gifting_card", first: 50) {
      nodes {
        id

        title: field(key: "title") {
          value
        }
        subTitle: field(key: "sub_title") {
          value
        }
        badge: field(key: "badge_text") {
          value
        }

        order: field(key: "order") {
          value
        }

        image: field(key: "image") {
          reference {
            ... on MediaImage {
              image {
                url
              }
            }
          }
        }

        collection: field(key: "collection") {
          reference {
            ... on Collection {
              handle
              title
            }
          }
        }

        tab: field(key: "tab") {
          reference {
            ... on Metaobject {
              id
            }
          }
        }
      }
    }
  }
`;

const NEW_AT_HALDIRAMS = gql`
  query NewAtHaldirams {
    collection(handle: "new-at-haldiram-s") {
      id
      title
      handle
      products(first: 5) {
        nodes {
          id
          title
          handle
          media(first: 10) {
            edges {
              node {
                mediaContentType
                ... on MediaImage {
                  id
                  image {
                    url
                  }
                }
                ... on Video {
                  id
                  previewImage {
                    url
                    altText
                  }
                  sources {
                    url
                    mimeType
                    format
                  }
                }
              }
            }
          }
          collections(first: 3) {
            nodes {
              id
              title
              handle
            }
          }
          descriptionHtml
          shortDescription: metafield(
            namespace: "custom"
            key: "short_description"
          ) {
            value
          }

          gstTaxClass: metafield(namespace: "custom", key: "gst_tax_class") {
            value
          }

          featuredImage {
            url
            altText
          }

          priceRange {
            minVariantPrice {
              amount
              currencyCode
            }
            maxVariantPrice {
              amount
              currencyCode
            }
          }

          variants(first: 10) {
            nodes {
              id
              title
              availableForSale
              quantityAvailable
              price {
                amount
                currencyCode
              }
              compareAtPrice {
                amount
                currencyCode
              }
              metafield(namespace: "custom", key: "product_images") {
                references(first: 10) {
                  edges {
                    node {
                      ... on MediaImage {
                        image {
                          url
                        }
                      }
                    }
                  }
                }
              }
            }
          }

          tags
        }
      }
    }
  }
`;

const HAMPERLIST_PAGE = gql`
  query HamperTabsAndCards {
    hamperTabs: metaobjects(type: "hamper_tabs", first: 20) {
      nodes {
        id

        label: field(key: "label") {
          value
        }

        icon: field(key: "icon") {
          reference {
            ... on MediaImage {
              image {
                url
                altText
              }
            }
          }
        }

        order: field(key: "order") {
          value
        }
      }
    }

    hamperCards: metaobjects(type: "hamper_cards", first: 50) {
      nodes {
        id

        title: field(key: "title") {
          value
        }

        subTitle: field(key: "subtitle") {
          value
        }

        badge: field(key: "badge_text") {
          value
        }

        order: field(key: "order") {
          value
        }

        image: field(key: "image") {
          reference {
            ... on MediaImage {
              image {
                url
              }
            }
          }
        }

        collection: field(key: "collection") {
          reference {
            ... on Collection {
              handle
              title
            }
          }
        }

        tab: field(key: "tab") {
          reference {
            ... on Metaobject {
              id
            }
          }
        }
      }
    }
  }
`;

const GET_PRODUCT_CATEGORY_PARENT = gql`
  query GetProductCategoryParent($handle: String!) {
    metaobject(handle: { type: "product_category", handle: $handle }) {
      id

      labelField: field(key: "label") {
        value
      }

      parentField: field(key: "parent") {
        reference {
          ... on Metaobject {
            parentLabel: field(key: "label") {
              value
            }
            handle
          }
        }
      }
    }
  }
`;

const HOME_PAGE_TEASER = gql`
  query getProductMetafieldsByHandle($handle: String!) {
    productByHandle(handle: $handle) {
      #  dropdown_option_custom: metafield(namespace: "custom", key: "dropdown_option_custom") {
      #  value
      #type
      #}
      # card_type: metafield(namespace: "custom", key: "card_type") {
      #  value
      #type
      # }
      showPdpBanner: metafield(namespace: "custom", key: "show_pdp_banner") {
        value
        type
      }
      banner_data: metafield(namespace: "custom", key: "banner_data") {
        reference {
          ... on Metaobject {
            id
            title: field(key: "title") {
              value
            }
            description: field(key: "description") {
              value
            }
            cta_title: field(key: "cta_title") {
              value
            }
            cta_link: field(key: "cta_link") {
              value
            }

            background_image: field(key: "background_image") {
              reference {
                ... on MediaImage {
                  image {
                    url
                    altText
                    width
                    height
                  }
                }
              }
            }
          }
        }
      }
      delivery_tab: metafield(namespace: "custom", key: "delivery_tab") {
        references(first: 20) {
          nodes {
            ... on Metaobject {
              id
              title: field(key: "title") {
                value
              }
              value: field(key: "value") {
                value
              }
              description: field(key: "description") {
                value
              }
              icon: field(key: "icon") {
                reference {
                  ... on MediaImage {
                    image {
                      url
                      altText
                    }
                  }
                }
              }
              priority: field(key: "priority") {
                value
              }
            }
          }
        }
      }

      detail_tab: metafield(namespace: "custom", key: "detail_tab") {
        references(first: 20) {
          nodes {
            ... on Metaobject {
              id
              title: field(key: "title") {
                value
              }
              value: field(key: "value") {
                value
              }
              description: field(key: "description") {
                value
              }
              icon: field(key: "icon") {
                reference {
                  ... on MediaImage {
                    image {
                      url
                      altText
                    }
                  }
                }
              }
              priority: field(key: "priority") {
                value
              }
            }
          }
        }
      }
      items_included_tab: metafield(
        namespace: "custom"
        key: "items_included_tab"
      ) {
        references(first: 20) {
          nodes {
            ... on Metaobject {
              id
              title: field(key: "title") {
                value
              }
              weight: field(key: "weight") {
                value
              }
              icon: field(key: "icon") {
                reference {
                  ... on MediaImage {
                    image {
                      url
                      altText
                    }
                  }
                }
              }
              priority: field(key: "priority") {
                value
              }
            }
          }
        }
      }
      product_tabs: metafield(namespace: "custom", key: "product_tabs") {
        references(first: 20) {
          nodes {
            ... on Metaobject {
              id
              type
              fields {
                key
                value
              }
            }
          }
        }
      }

      serviceablePincodes: metafield(
        namespace: "custom"
        key: "serviceable_pincodes"
      ) {
        type
        reference {
          ... on GenericFile {
            id
            url
            mimeType
          }
        }
      }
    }
    shop {
      pincodeSuccessMsg: metafield(
        namespace: "custom"
        key: "pincode_success_message"
      ) {
        value
      }
      pincodeErrorMsg: metafield(
        namespace: "custom"
        key: "pincode_error_message"
      ) {
        value
      }
    }
    cardTypes: metaobjects(type: "card_types", first: 10) {
      nodes {
        id
        title: field(key: "title") {
          value
        }
      }
    }
  }
`;

const HOME_PAGE_BULK_ORDER_DATA = gql`
  query GetHomePageBanner {
    metaobjects(type: "home_page_banner", first: 20, sortKey: "updated_at") {
      nodes {
        id
        handle

        heading: field(key: "heading") {
          value
        }

        subHeading: field(key: "sub_heading") {
          value
        }

        ctaText: field(key: "cta_text") {
          value
        }

        ctaUrl: field(key: "cta_url") {
          value
        }

        order: field(key: "order") {
          value
        }
        desktopMedia: field(key: "desktop_media") {
          reference {
            __typename
            ... on MediaImage {
              image {
                url
                altText
              }
            }
            ... on Video {
              previewImage {
                url
              }
              sources {
                url
                mimeType
              }
            }
          }
        }

        mobileMedia: field(key: "mobile_media") {
          reference {
            __typename
            ... on MediaImage {
              image {
                url
                altText
              }
            }
            ... on Video {
              previewImage {
                url
              }
              sources {
                url
                mimeType
              }
            }
          }
        }
      }
    }
  }
`;
const GET_PAYMENT_FAILED_PAGE = gql`
  query PaymentFailedPage {
    metaobjects(type: "payment_failed_page", first: 1) {
      nodes {
        heading: field(key: "heading") {
          value
        }

        description: field(key: "description") {
          value
        }

        ctaLabel: field(key: "cta_label") {
          value
        }

        ctaUrl: field(key: "cta_url") {
          value
        }

        icon: field(key: "icon") {
          reference {
            ... on MediaImage {
              image {
                url
                altText
              }
            }
          }
        }
      }
    }
  }
`;

const ERROR_404_QUERY = gql`
  query ErrorPage {
    metaobjects(type: "error_page_404", first: 1) {
      nodes {
        heading: field(key: "heading") {
          value
        }
        description: field(key: "description") {
          value
        }
        ctaLabel: field(key: "cta_label") {
          value
        }
        ctaUrl: field(key: "cta_url") {
          value
        }
        icon: field(key: "icon") {
          reference {
            ... on MediaImage {
              image {
                url
                altText
              }
            }
          }
        }
      }
    }
  }
`;

const CONTACT_US = gql`
  query GetContactPage {
    metaobjects(type: "contact_page", first: 1) {
      nodes {
        id
        handle

        heading: field(key: "heading") {
          value
        }

        subheading: field(key: "subheading") {
          value
        }

        defaultTab: field(key: "default_tab") {
          value
        }

        seoTitle: field(key: "seo_title") {
          value
        }

        seoDescription: field(key: "seo_description") {
          value
        }

        tabs: field(key: "tabs") {
          references(first: 10) {
            nodes {
              ... on Metaobject {
                id
                handle
                tabKey: field(key: "tab_key") {
                  value
                }

                tabLabel: field(key: "tab_label") {
                  value
                }

                icon: field(key: "icon") {
                  reference {
                    ... on MediaImage {
                      image {
                        url
                        altText
                      }
                    }
                  }
                }
                activeIcon: field(key: "active_icon") {
                  reference {
                    ... on MediaImage {
                      image {
                        url
                        altText
                      }
                    }
                  }
                }

                order: field(key: "order") {
                  value
                }

                isEnabled: field(key: "is_enabled") {
                  value
                }

                layoutType: field(key: "layout_type") {
                  value
                }

                title: field(key: "title") {
                  value
                }

                description: field(key: "description") {
                  value
                }

                emailIcon: field(key: "email_icon") {
                  reference {
                    ... on MediaImage {
                      image {
                        url
                        altText
                      }
                    }
                  }
                }

                generalQueryLabel: field(key: "general_query_label") {
                  value
                }

                generalQueryEmail: field(key: "general_query_email") {
                  value
                }

                careersIcon: field(key: "careers_icon") {
                  reference {
                    ... on MediaImage {
                      image {
                        url
                        altText
                      }
                    }
                  }
                }

                careersEmailLabel: field(key: "careers_email_label") {
                  value
                }

                careersEmail: field(key: "careers_email") {
                  value
                }

                phoneIcon: field(key: "phone_icon") {
                  reference {
                    ... on MediaImage {
                      image {
                        url
                        altText
                      }
                    }
                  }
                }

                helplineNumberLabel: field(key: "helpline_number_label") {
                  value
                }

                helplineNumber: field(key: "helpline_number") {
                  value
                }

                corporateOfficeLabel: field(key: "corporate_office_label") {
                  value
                }

                registeredOfficeLabel: field(key: "registered_office_label") {
                  value
                }

                noticeIcon: field(key: "notice_icon") {
                  reference {
                    ... on MediaImage {
                      image {
                        url
                        altText
                      }
                    }
                  }
                }
                formReference: field(key: "form_reference") {
                  reference {
                    ... on Metaobject {
                      id
                      handle

                      formTitle: field(key: "form_title") {
                        value
                      }

                      formDescription: field(key: "form_description") {
                        value
                      }

                      complaintText: field(key: "complaint_text") {
                        value
                      }
                      submitLabel: field(key: "submit_label") {
                        value
                      }
                    }
                  }
                }

                formFields: field(key: "form_fields") {
                  references(first: 20) {
                    nodes {
                      ... on Metaobject {
                        id
                        handle

                        label: field(key: "label") {
                          value
                        }

                        fieldType: field(key: "field_type") {
                          value
                        }

                        required: field(key: "required") {
                          value
                        }

                        order: field(key: "order") {
                          value
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
`;

const CUSTOMER_CREATE = gql`
  mutation customerCreate($input: CustomerInput!) {
    customerCreate(input: $input) {
      customer {
        id
        email
      }
      userErrors {
        field
        message
      }
    }
  }
`;

export const CUSTOMER_SEND_INVITE = gql`
  mutation CustomerSendAccountInviteEmail($customerId: ID!) {
    customerSendAccountInviteEmail(customerId: $customerId) {
      customer {
        id
      }
      userErrors {
        field
        message
      }
    }
  }
`;

const CUSTOMER_LOGIN = gql`
  mutation Login($email: String!, $password: String!) {
    customerAccessTokenCreate(input: { email: $email, password: $password }) {
      customerAccessToken {
        accessToken
        expiresAt
      }
      customerUserErrors {
        message
      }
    }
  }
`;

// const GET_CUSTOMER_STATE = gql`
//   query getCustomerState($query: String!) {
//     customers(first: 1, query: $query) {
//       nodes {
//         id
//         state
//       }
//     }
//   }
// `;

const GET_CUSTOMER_ID_QUERY = `
  query getCustomerId($query: String!) {
  customers(first: 1, query: $query) {
    edges {
      node {
        id
        state
      }
    }
  }
}
`;

const GET_CUSTOMER = gql`
  query GetCustomer($token: String!) {
    customer(customerAccessToken: $token) {
      id
      firstName
      lastName
      email
      phone
      acceptsMarketing
      createdAt
    }
  }
`;
const TERMS_PAGE_QUERY = gql`
  query TermsPage($handle: String!) {
    metaobject(handle: { type: "legal_page", handle: $handle }) {
      heading: field(key: "heading") {
        value
      }

      seo_title: field(key: "seo_title") {
        value
      }

      content: field(key: "content") {
        value
      }

      seo_description: field(key: "seo_description") {
        value
      }

      noindex: field(key: "noindex") {
        value
      }
    }
  }
`;

const GOOGLE_MAP_API_KEY = gql`
  query GOOGLE_MAP_API_KEY {
    shop {
      metafield(namespace: "setting", key: "google_map_api_key") {
        value
      }
    }
  }
`;

const STORE_LOCATOR_CITIES = gql`
  query STORE_LOCATOR_CITIES {
    metaobjects(type: "city", first: 50) {
      nodes {
        id
        fields {
          key
          value
        }
      }
    }
  }
`;

const STORE_LOCATOR_STORES = gql`
  query STORE_LOCATOR_STORES {
    metaobjects(type: "stores", first: 100) {
      nodes {
        id
        fields {
          key
          value
          reference {
            ... on Metaobject {
              id
              fields {
                key
                value
              }
            }
            ... on MediaImage {
              image {
                url
                altText
                width
                height
              }
            }
          }
        }
      }
    }
  }
`;

const STORE_LOCATOR_CONTENT = gql`
  query StoreLocator {
    metaobjects(type: "store_locator", first: 1) {
      nodes {
        heading: field(key: "heading") {
          value
        }
        subheading: field(key: "subheading") {
          value
        }
        selectCityLabel: field(key: "select_city_label") {
          value
        }
        defaultText: field(key: "default_dropdown_text") {
          value
        }
        useCurrentLocation: field(key: "use_current_location") {
          value
        }
        locationIcon: field(key: "location_icon") {
          reference {
            ... on MediaImage {
              image {
                url
                altText
              }
            }
          }
        }
        locationsFound: field(key: "locations_found") {
          value
        }
      }
    }
  }
`;

const GET_BRAND_LOGO = gql`
  query GetBrandLogo {
    shop {
      name
      brand {
        logo {
          image {
            url
            altText
            width
            height
          }
        }
      }
    }
  }
`;

const FAVICON = gql`
  query GetSquareLogo {
    shop {
      brand {
        squareLogo {
          image {
            url
            altText
            width
            height
          }
        }
      }
    }
  }
`;

const GET_TOP_PICKS_PRODUCTS = gql`
  query GetTopPicsProductsById($id: ID!) {
    node(id: $id) {
      ... on Product {
        id
        title
        metafield(namespace: "custom", key: "top_pics") {
          references(first: 20) {
            nodes {
              ... on Product {
                id
                title
                handle
                featuredImage {
                  url
                  altText
                }
                collections(first: 3) {
                  nodes {
                    id
                    title
                    handle
                  }
                }

                priceRange {
                  minVariantPrice {
                    amount
                    currencyCode
                  }
                }

                compareAtPriceRange {
                  minVariantPrice {
                    amount
                  }
                }

                variants(first: 10) {
                  nodes {
                    id
                    title
                    selectedOptions {
                      name
                      value
                    }
                    price {
                      amount
                    }
                    compareAtPrice {
                      amount
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
`;

const TRACK_YOUR_ORDER = gql`
  query getTrackingPageContent($handle: String!) {
    metaobject(handle: { handle: $handle, type: "order_tracking_page" }) {
      id
      handle
      title: field(key: "title") {
        value
      }
      description: field(key: "description") {
        value
      }
      label: field(key: "label") {
        value
      }
      placeholder: field(key: "placeholder") {
        value
      }
      buttonText: field(key: "button_text") {
        value
      }
      trackingUrl: field(key: "tracking_url") {
        value
      }
      logo: field(key: "logo") {
        reference {
          ... on MediaImage {
            image {
              url
              altText
            }
          }
        }
      }
    }
  }
`;

const GET_COLLECTION_PRODUCTS = gql`
  query CollectionProducts($handle: String!) {
    collection(handle: $handle) {
      id
      title

      products(first: 10) {
        nodes {
          id
          title
          handle
          gstTaxClass: metafield(namespace: "custom", key: "gst_tax_class") {
            value
          }
          media(first: 10) {
            edges {
              node {
                mediaContentType
                ... on MediaImage {
                  id
                  image {
                    url
                  }
                }
                ... on Video {
                  id
                  previewImage {
                    url
                    altText
                  }
                  sources {
                    url
                    mimeType
                    format
                  }
                }
              }
            }
          }

          variants(first: 10) {
            nodes {
              id
              title
              price {
                amount
              }
              compareAtPrice {
                amount
              }
              availableForSale
              quantityAvailable
              metafield(namespace: "custom", key: "product_images") {
                references(first: 10) {
                  edges {
                    node {
                      ... on MediaImage {
                        image {
                          url
                        }
                      }
                    }
                  }
                }
              }
            }
          }
          items_included_tab: metafield(
            namespace: "custom"
            key: "items_included_tab"
          ) {
            references(first: 20) {
              nodes {
                ... on Metaobject {
                  id
                  title: field(key: "title") {
                    value
                  }
                  weight: field(key: "weight") {
                    value
                  }
                  icon: field(key: "icon") {
                    reference {
                      ... on MediaImage {
                        image {
                          url
                          altText
                        }
                      }
                    }
                  }
                  priority: field(key: "priority") {
                    value
                  }
                }
              }
            }
          }
        }
      }
    }
  }
`;

const ACTIVATE_PAGE_CONTENT = gql`
  query ActivatePage {
    metaobjects(type: "activate_page", first: 1) {
      nodes {
        heading: field(key: "heading") {
          value
        }
        subheading: field(key: "subheading") {
          value
        }
        passwordLabel: field(key: "password_label") {
          value
        }
        passwordPlaceholder: field(key: "password_placeholder") {
          value
        }
        confirmPasswordLabel: field(key: "confirm_password_label") {
          value
        }
        confirmPasswordPlaceholder: field(key: "confirm_password_placeholder") {
          value
        }
        submitButtonLabel: field(key: "submit_button_label") {
          value
        }
      }
    }
  }
`;

const REGISTER_CONTENT = gql`
  query RegistrationPage {
    metaobjects(type: "register_page", first: 1) {
      nodes {
        page_key: field(key: "page_key") {
          value
        }
        heading: field(key: "heading") {
          value
        }
        subheading: field(key: "subheading") {
          value
        }
        firstNameLabel: field(key: "first_name_label") {
          value
        }
        firstNamePlaceholder: field(key: "first_name_placeholder") {
          value
        }
        lastNameLabel: field(key: "last_name_label") {
          value
        }
        lastNamePlaceholder: field(key: "last_name_placeholder") {
          value
        }
        emailLabel: field(key: "email_label") {
          value
        }
        emailPlaceholder: field(key: "email_placeholder") {
          value
        }
        mobileLabel: field(key: "mobile_label") {
          value
        }
        mobilePlaceholder: field(key: "mobile_placeholder") {
          value
        }
        registerButtonText: field(key: "register_button_text") {
          value
        }
        loginPromptText: field(key: "login_prompt_text") {
          value
        }
        seoTitle: field(key: "seo_title") {
          value
        }
        seoDescription: field(key: "seo_description") {
          value
        }
        noIndex: field(key: "noindex") {
          value
        }
      }
    }
  }
`;

const LOGIN_CONTENT = gql`
  query LoginPage {
    metaobjects(type: "auth_page", first: 1) {
      nodes {
        page_key: field(key: "page_key") {
          value
        }
        heading: field(key: "heading") {
          value
        }
        subheading: field(key: "subheading") {
          value
        }
        emailLabel: field(key: "email_label") {
          value
        }
        emailPlaceholder: field(key: "email_placeholder") {
          value
        }
        password: field(key: "password_label") {
          value
        }
        passwordPlaceholder: field(key: "password_placeholder") {
          value
        }
        forgotPassword: field(key: "forgot_password_text") {
          value
        }
        loginButtonText: field(key: "login_button_text") {
          value
        }
        registerPromptText: field(key: "register_prompt_text") {
          value
        }
        seoTitle: field(key: "seo_title") {
          value
        }
        seoDescription: field(key: "seo_description") {
          value
        }
        noIndex: field(key: "noindex") {
          value
        }
      }
    }
  }
`;
const GET_BLOG_DETAILS_PAGE_CONTENT = gql`
  query getArticleDetails($blogHandle: String!, $articleHandle: String!) {
    blog(handle: $blogHandle) {
      articleByHandle(handle: $articleHandle) {
        id
        title
        excerpt
        contentHtml
        publishedAt
        authorV2 {
          name
        }
        image {
          url
          altText
        }
        tags
        detailBanner: metafield(
          namespace: "custom"
          key: "blog_detail_banner"
        ) {
          reference {
            ... on MediaImage {
              image {
                url
                altText
              }
            }
          }
        }

        # Continue Reading
        blog {
          articles(first: 3) {
            nodes {
              title
              handle
              tags
              image {
                url
              }
              publishedAt
              excerpt
            }
          }
        }
      }
    }
  }
`;

const GET_CUSTOMER_ACTIVE_CART = gql`
  query getCustomerActiveCart($token: String!) {
    customer(customerAccessToken: $token) {
      id
      email
      activeCart: metafield(namespace: "custom", key: "active_cart_id") {
        value
      }
    }
  }
`;

const ATTACH_CUSTOMER_TO_CART = gql`
  mutation attachCustomer($cartId: ID!, $token: String!) {
    cartBuyerIdentityUpdate(
      cartId: $cartId
      buyerIdentity: { customerAccessToken: $token }
    ) {
      cart {
        id
        buyerIdentity {
          customer {
            id
            email
          }
        }
      }
      userErrors {
        message
      }
    }
  }
`;

const GET_BLOG_LISTING = gql`
  query getBlogListing($blogHandle: String!) {
    blog(handle: $blogHandle) {
      title
      articles(first: 30, sortKey: PUBLISHED_AT, reverse: true) {
        nodes {
          title
          contentHtml
          handle
          publishedAt
          excerpt
          blog {
            handle
          }
          image {
            url
            altText
          }
          tags
          viewCount: metafield(namespace: "custom", key: "view_count") {
            value
          }
          isTrending: metafield(namespace: "custom", key: "is_trending") {
            value
          }
          sortCategory: metafield(namespace: "custom", key: "sort_category") {
            reference {
              ... on Metaobject {
                name: field(key: "name") {
                  value
                }
              }
            }
          }
          videoUrl: metafield(namespace: "custom", key: "video_url") {
            value
          }
        }
      }
    }
  }
`;
const GET_BLOG_SORT_BY_CATEGORIES = gql`
  query getSortByCategories {
    metaobjects(type: "blog_sort_by", first: 10) {
      nodes {
        id
        handle
        name: field(key: "name") {
          value
        }
        order: field(key: "order") {
          value
        }
      }
    }
  }
`;

const GET_HOMEPAGE_STORY_BANNER = gql`
  query GetHomePageStoryBanner {
    metaobjects(type: "homepage_story_banner", first: 10) {
      nodes {
        id
        handle

        heading: field(key: "heading") {
          value
        }

        subHeading: field(key: "sub_heading") {
          value
        }

        ctaText: field(key: "cta_text") {
          value
        }

        ctaUrl: field(key: "cta_url") {
          value
        }

        order: field(key: "order") {
          value
        }
        desktopMedia: field(key: "desktop_media") {
          reference {
            __typename
            ... on MediaImage {
              image {
                url
                altText
              }
            }
            ... on Video {
              previewImage {
                url
              }
              sources {
                url
                mimeType
              }
            }
          }
        }

        mobileMedia: field(key: "mobile_media") {
          reference {
            __typename
            ... on MediaImage {
              image {
                url
                altText
              }
            }
            ... on Video {
              previewImage {
                url
              }
              sources {
                url
                mimeType
              }
            }
          }
        }
      }
    }
  }
`;

export {
  FOOTER_MENU,
  FOOTER_CONTENT,
  HEADER_QUERY,
  COLLECTION_IMAGE_QUERY_BY_IDS,
  COLLECTION_IMAGE_QUERY_BY_HANDLE,
  SEARCH_BEST_SELLING_HAMPERS,
  OUR_BEST_SELLERS,
  GIFTING_FEATURE,
  GLOBAL_PRODUCT_SEARCH,
  NEWSLETTER,
  HEADER_ANNOUNCEMENT_BAR,
  HEADER_ANNOUNCEMENT_BAR_MESSAGES,
  CUSTOMER_CREATE_MUTATION,
  PLP_QUERY,
  GET_CART_ITEMS,
  REMOVE_CART_ITEM,
  UPDATE_CART,
  ADD_TO_CART,
  CARTS_RECOMMENDED_PRODUCTS,
  CREATE_CART,
  PRODUCTS_TABS,
  PDP_SECTIONS_DATA,
  PDP_SECTIONS_PRODUCT_BY_HANDLE_DATA,
  PDP_PAGE_DATA,
  PDP_SEE_MORE_HAMPERS,
  GET_PRODUCTS_CATEGORY_QUERY,
  GET_GIFTING_CARDS,
  NEW_AT_HALDIRAMS,
  HAMPERLIST_PAGE,
  GET_PRODUCT_CATEGORY_PARENT,
  HOME_PAGE_TEASER,
  ERROR_404_QUERY,
  CONTACT_US,
  CUSTOMER_CREATE,
  CUSTOMER_LOGIN,
  GET_CUSTOMER,
  GET_PAYMENT_FAILED_PAGE,
  TERMS_PAGE_QUERY,
  GOOGLE_MAP_API_KEY,
  STORE_LOCATOR_CITIES,
  STORE_LOCATOR_STORES,
  STORE_LOCATOR_CONTENT,
  GET_BRAND_LOGO,
  GET_TOP_PICKS_PRODUCTS,
  HOME_PAGE_BULK_ORDER_DATA,
  FAVICON,
  TRACK_YOUR_ORDER,
  GET_COLLECTION_PRODUCTS,
  ACTIVATE_PAGE_CONTENT,
  REGISTER_CONTENT,
  LOGIN_CONTENT,
  GET_CUSTOMER_ID_QUERY,
  GET_CUSTOMER_ACTIVE_CART,
  ATTACH_CUSTOMER_TO_CART,
  GET_BLOG_LISTING,
  GET_BLOG_SORT_BY_CATEGORIES,
  GET_BLOG_DETAILS_PAGE_CONTENT,
  GET_HOMEPAGE_STORY_BANNER,
};
