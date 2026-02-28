import { Product, Collection, Cart } from '@/types/shopify';

type ShopifyFetchParams = {
    query: string;
    variables?: Record<string, unknown>;
};

export async function shopifyFetch<T>({ query, variables }: ShopifyFetchParams): Promise<{ status: number; body?: T }> {
    const domain = process.env.SHOPIFY_STORE_DOMAIN;
    const token = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;

    if (!domain || !token) {
        throw new Error('Shopify environment variables are missing.');
    }

    const endpoint = `https://${domain}/api/2024-01/graphql.json`;

    try {
        const response = await fetch(endpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-Shopify-Storefront-Access-Token': token,
            },
            body: JSON.stringify({
                query,
                ...(variables && { variables }),
            }),
            next: { revalidate: 60 },
        });

        const body = await response.json();

        if (body.errors) {
            console.error('Shopify API Errors:', body.errors);
            throw new Error('Shopify API returned an error');
        }

        return {
            status: response.status,
            body: body.data,
        };
    } catch (error) {
        console.error('Error fetching from Shopify:', error);
        throw error;
    }
}

// Queries
const PRODUCTS_QUERY = `
  query getProducts($first: Int!) {
    products(first: $first) {
      edges {
        node {
          id
          title
          handle
          descriptionHtml
          priceRange {
            minVariantPrice {
              amount
              currencyCode
            }
          }
          images(first: 1) {
            edges {
              node {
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

const PRODUCT_BY_HANDLE_QUERY = `
  query getProductByHandle($handle: String!) {
    product(handle: $handle) {
      id
      title
      handle
      descriptionHtml
      priceRange {
        minVariantPrice {
          amount
          currencyCode
        }
      }
      compareAtPriceRange {
        minVariantPrice {
          amount
          currencyCode
        }
      }
      images(first: 5) {
        edges {
          node {
            url
            altText
            width
            height
          }
        }
      }
      variants(first: 100) {
        edges {
          node {
            id
            title
            availableForSale
            price {
              amount
              currencyCode
            }
            selectedOptions {
              name
              value
            }
          }
        }
      }
      seo {
        title
        description
      }
    }
  }
`;

const COLLECTIONS_QUERY = `
  query getCollections($first: Int!) {
    collections(first: $first) {
      edges {
        node {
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
  }
`;

const CREATE_CART_MUTATION = `
  mutation createCart($input: CartInput) {
    cartCreate(input: $input) {
      cart {
        id
        checkoutUrl
      }
    }
  }
`;

const ADD_TO_CART_MUTATION = `
  mutation addToCart($cartId: ID!, $lines: [CartLineInput!]!) {
    cartLinesAdd(cartId: $cartId, lines: $lines) {
      cart {
        id
        checkoutUrl
        lines(first: 10) {
          edges {
            node {
              id
              quantity
              merchandise {
                ... on ProductVariant {
                  id
                  title
                  price {
                    amount
                    currencyCode
                  }
                  product {
                    title
                    handle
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

export async function getProducts(first: number = 10): Promise<Product[]> {
    const { body } = await shopifyFetch<{ products: { edges: { node: Product }[] } }>({
        query: PRODUCTS_QUERY,
        variables: { first },
    });
    return body?.products.edges.map((edge) => edge.node) || [];
}

export async function getProductByHandle(handle: string): Promise<Product | null> {
    const { body } = await shopifyFetch<{ product: Product | null }>({
        query: PRODUCT_BY_HANDLE_QUERY,
        variables: { handle },
    });
    return body?.product || null;
}

export async function getCollections(first: number = 10): Promise<Collection[]> {
    const { body } = await shopifyFetch<{ collections: { edges: { node: Collection }[] } }>({
        query: COLLECTIONS_QUERY,
        variables: { first },
    });
    return body?.collections.edges.map((edge) => edge.node) || [];
}

export async function createCart(): Promise<Cart | null> {
    const { body } = await shopifyFetch<{ cartCreate: { cart: Cart } }>({
        query: CREATE_CART_MUTATION,
        variables: { input: {} },
    });
    return body?.cartCreate.cart || null;
}

export async function addToCart(cartId: string, lines: { merchandiseId: string; quantity: number }[]): Promise<Cart | null> {
    const { body } = await shopifyFetch<{ cartLinesAdd: { cart: Cart } }>({
        query: ADD_TO_CART_MUTATION,
        variables: { cartId, lines },
    });
    return body?.cartLinesAdd.cart || null;
}
