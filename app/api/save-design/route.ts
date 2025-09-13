import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import fs from 'fs'
import path from 'path'

export const runtime = 'nodejs'

const schema = z.object({
  product: z.string(),
  color: z.string(),
  size: z.string(),
  qty: z.number().int().positive(),
  design: z.object({
    text: z.string(),
    font: z.string(),
    fontSize: z.number(),
    textX: z.number(),
    textY: z.number(),
    image: z.object({ scale: z.number(), x: z.number(), y: z.number() }).nullable()
  }),
  printArea: z.object({ x: z.number(), y: z.number(), w: z.number(), h: z.number() })
})

export async function POST(req: NextRequest) {
  const body = await req.json()
  const parsed = schema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ ok: false, message: 'Invalid payload', issues: parsed.error.flatten() }, { status: 400 })
  }
  const dir = process.env.ASSETS_DIR || (process.env.VERCEL ? '/tmp/uploads' : './public/uploads')
  fs.mkdirSync(dir, { recursive: true })
  const id = Date.now().toString()
  fs.writeFileSync(path.join(dir, `design-${id}.json`), JSON.stringify(parsed.data, null, 2))
  return NextResponse.json({ ok: true, id, message: 'Design saved. (Serverless /tmp on Vercel)' })
}