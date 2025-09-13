# FHINtShirt — Vercel-ready Customizer + Shopify Checkout

## Env vars
```
SHOPIFY_STORE_DOMAIN=yourshop.myshopify.com
SHOPIFY_STOREFRONT_API_TOKEN=...
SHOPIFY_API_VERSION=2024-07
SHOPIFY_CUSTOM_VARIANT_ID=gid://shopify/ProductVariant/XXXXXXXXXXXX
ASSETS_DIR=/tmp/uploads   # recommended on Vercel
```

## Notes
- API routes run on Node runtime (`export const runtime = 'nodejs'`).
- File writes go to `/tmp/uploads` on Vercel (ephemeral). For persistence, swap to S3/Supabase later.