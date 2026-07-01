import { shopifyClient } from '@/lib/shopify';

export default async function Home() {
  const query = `
  query {
    products(first: 10) {
      edges {
        node {
          id
          title
          handle
          priceRange {
            minVariantPrice {
              amount
              currencyCode
            }
          }
          variants(first: 10) {
            edges {
              node {
                id
                title
                price {
                  amount
                  currencyCode
                }
                availableForSale
              }
            }
          }
        }
      }
    }
  }
`;

  const { data, errors } = await shopifyClient.request(query);

  console.log('Shopify data:', JSON.stringify(data, null, 2));
  if (errors) console.error('Shopify errors:', errors);

  return (
    <div>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}
