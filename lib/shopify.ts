export async function storefront<T>(query: string, variables?: Record<string, any>): Promise<T> {
  const domain = process.env.SHOPIFY_STORE_DOMAIN
  const token = process.env.SHOPIFY_STOREFRONT_API_TOKEN
  const version = process.env.SHOPIFY_API_VERSION || '2024-07'
  if (!domain || !token) throw new Error('Missing Shopify env vars')
  const res = await fetch(`https://${domain}/api/${version}/graphql.json`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Shopify-Storefront-Access-Token': token },
    body: JSON.stringify({ query, variables }),
    next: { revalidate: 0 }
  })
  const json = await res.json()
  return json as T
}