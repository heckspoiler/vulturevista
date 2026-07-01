import { createStorefrontApiClient } from '@shopify/storefront-api-client';

export const shopifyClient = createStorefrontApiClient({
  storeDomain: process.env.SHOPIFY_STORE_DOMAIN!,
  apiVersion: '2026-07',
  privateAccessToken: process.env.SHOPIFY_PRIVATE_KEY!,
});
