import { NextRequest, NextResponse } from 'next/server'
import { storefront } from '@/lib/shopify'

export const runtime = 'nodejs'

const MUTATION = /* GraphQL */ `#graphql
mutation CreateCheckout($lineItems: [CheckoutLineItemInput!]!, $attributes: [AttributeInput!]) {
  checkoutCreate(input: { lineItems: $lineItems, customAttributes: $attributes }) {
    checkout { id webUrl }
    userErrors { field message }
  }
}`

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { qty = 1, attributes = [] } = body || {}
    const variantId = process.env.SHOPIFY_CUSTOM_VARIANT_ID
    if (!variantId) return NextResponse.json({ ok: false, message: 'Missing SHOPIFY_CUSTOM_VARIANT_ID' }, { status: 500 })
    const lineItems = [{ variantId, quantity: Math.max(1, parseInt(String(qty))), customAttributes: attributes }]
    const result = await storefront<any>(MUTATION, { lineItems, attributes })
    const errors = result?.data?.checkoutCreate?.userErrors
    if (errors && errors.length) return NextResponse.json({ ok: false, message: errors.map((e:any)=>e.message).join('; ') }, { status: 400 })
    const webUrl = result?.data?.checkoutCreate?.checkout?.webUrl
    if (!webUrl) return NextResponse.json({ ok: false, message: 'Checkout not created' }, { status: 500 })
    return NextResponse.json({ ok: true, webUrl })
  } catch (e:any) {
    return NextResponse.json({ ok: false, message: e.message || 'Unexpected error' }, { status: 500 })
  }
}