import { GraphQLClient, gql } from 'graphql-request'

const client = new GraphQLClient(
  `https://${import.meta.env.VITE_SHOPIFY_STORE_DOMAIN}/api/2024-07/graphql.json`,
  {
    headers: {
      'X-Shopify-Storefront-Access-Token': import.meta.env.VITE_SHOPIFY_STOREFRONT_ACCESS_TOKEN,
      'Content-Type': 'application/json',
    },
  }
)

export const fetchProducts = async () => {
  const query = gql`
    {
      products(first: 10) {
        edges {
          node {
            id
            title
            description
            handle
            images(first: 1) {
              edges {
                node {
                  src
                  altText
                }
              }
            }
            variants(first: 1) {
              edges {
                node {
                  id
                  price {
                    amount
                    currencyCode
                  }
                }
              }
            }
          }
        }
      }
    }
  `
  const data = await client.request(query)
  return data.products.edges.map(edge => edge.node)
}

export const createCartCheckout = async (lineItems) => {
  const mutation = gql`
    mutation cartCreate($input: CartInput!) {
      cartCreate(input: $input) {
        cart {
          id
          checkoutUrl
        }
      }
    }
  `

  const variables = {
    input: {
      lines: lineItems.map(item => ({
        merchandiseId: item.merchandiseId,
        quantity: item.quantity || 1,
      })),
    },
  }

  const data = await client.request(mutation, variables)
  return data.cartCreate.cart.checkoutUrl
}
