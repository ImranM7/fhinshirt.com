'use client'
import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Download, Image as ImageIcon, Type, ShoppingCart, RotateCcw, Trash2 } from 'lucide-react'

const SHIRT_COLORS = [
  { name: 'Black', value: '#111111' }, { name: 'White', value: '#FFFFFF', border: true },
  { name: 'Indigo', value: '#4B0082' }, { name: 'Blue Dusk', value: '#2F3A56' },
  { name: 'Dark Chocolate', value: '#3C2415' }, { name: 'Gold', value: '#FFD54D' },
  { name: 'Heather Sapphire', value: '#15A3D1' }, { name: 'Irish Green', value: '#00A44D' },
  { name: 'Jade Dome', value: '#00A1A1' }, { name: 'Maroon', value: '#800000' },
]
const FONTS = [
  'Inter, system-ui, Avenir, Helvetica, Arial, sans-serif',
  'Impact, Haettenschweiler, "Arial Narrow Bold", sans-serif',
  '"Times New Roman", Times, serif', '"Courier New", Courier, monospace',
  '"Trebuchet MS", Helvetica, sans-serif', 'Georgia, serif',
]
const SIZES = ['Youth S','Youth M','Youth L','S','M','L','XL','2XL','3XL']

function drawTee(ctx: CanvasRenderingContext2D, w:number, h:number, color:string){
  ctx.clearRect(0,0,w,h)
  const cx=w/2, teeW=Math.min(w*0.68,560), teeH=teeW*1.05, x=cx-teeW/2, y=h*0.06, r=18
  ctx.fillStyle=color; ctx.strokeStyle='rgba(0,0,0,0.15)'; ctx.lineWidth=2
  ctx.beginPath(); ctx.moveTo(x+r,y); ctx.lineTo(x+teeW-r,y); ctx.quadraticCurveTo(x+teeW,y,x+teeW,y+r)
  ctx.lineTo(x+teeW,y+teeH*0.15); ctx.lineTo(x+teeW+teeW*0.12,y+teeH*0.28); ctx.lineTo(x+teeW*0.85,y+teeH*0.38)
  ctx.lineTo(x+teeW*0.85,y+teeH-r); ctx.quadraticCurveTo(x+teeW*0.85,y+teeH,x+teeW*0.85-r,y+teeH)
  ctx.lineTo(x+teeW*0.15+r,y+teeH); ctx.quadraticCurveTo(x+teeW*0.15,y+teeH,x+teeW*0.15,y+teeH-r)
  ctx.lineTo(x+teeW*0.15,y+teeH*0.38); ctx.lineTo(x-teeW*0.12,y+teeH*0.28); ctx.lineTo(x,y+teeH*0.15)
  ctx.lineTo(x,y+r); ctx.quadraticCurveTo(x,y,x+r,y); ctx.closePath(); ctx.fill(); ctx.stroke()
  ctx.save(); (ctx as any).globalCompositeOperation='destination-out'; ctx.beginPath()
  ctx.arc(cx,y+teeH*0.08,teeW*0.12,0,Math.PI,true); ctx.lineTo(cx-teeW*0.12,y); ctx.lineTo(cx+teeW*0.12,y); ctx.closePath(); ctx.fill(); ctx.restore()
  const padX=teeW*0.2, padY=teeH*0.18, paX=x+padX, paY=y+padY, paW=teeW-padX*2, paH=teeH*0.45
  ctx.setLineDash([6,6]); ctx.strokeStyle=color.toLowerCase()==='#ffffff'?'rgba(0,0,0,0.4)':'rgba(255,255,255,0.55)'
  ctx.lineWidth=1.5; ctx.strokeRect(paX,paY,paW,paH); ctx.setLineDash([]); return { x:paX,y:paY,w:paW,h:paH }
}

export default function Page(){
  const canvasRef=useRef<HTMLCanvasElement|null>(null)
  const [shirtColor,setShirtColor]=useState(SHIRT_COLORS[0].value)
  const [size,setSize]=useState('M'); const [qty,setQty]=useState(1)
  const [text,setText]=useState('YOUR TEXT'); const [font,setFont]=useState(FONTS[0]); const [fontSize,setFontSize]=useState(48)
  const [textX,setTextX]=useState(50); const [textY,setTextY]=useState(25)
  const [imgSrc,setImgSrc]=useState<string|null>(null); const [imgScale,setImgScale]=useState(60); const [imgX,setImgX]=useState(50); const [imgY,setImgY]=useState(65)
  const [printArea,setPrintArea]=useState({ x:0,y:0,w:0,h:0 })

  useEffect(()=>{
    const c=canvasRef.current!, ctx=c.getContext('2d')!
    const DPR=Math.max(1,Math.min(2,window.devicePixelRatio||1)); const cssW=Math.min(720,Math.min(window.innerWidth-32,720)), cssH=cssW*1.2
    c.width=cssW*DPR; c.height=cssH*DPR; c.style.width=cssW+'px'; c.style.height=cssH+'px'; ctx.setTransform(DPR,0,0,DPR,0,0)
    const pa=drawTee(ctx, cssW, cssH, shirtColor); setPrintArea(pa)
    if(imgSrc){ const img=new Image(); img.onload=()=>{ const targetW=(imgScale/100)*pa.w; const ratio=img.height?img.width/img.height:1
      const dw=targetW, dh=targetW/ratio, dx=pa.x+(imgX/100)*pa.w-dw/2, dy=pa.y+(imgY/100)*pa.h-dh/2; ctx.drawImage(img,dx,dy,dw,dh) }; img.src=imgSrc }
    ctx.fillStyle=shirtColor.toLowerCase()==='#ffffff'?'#111':'#fff'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.font=`${fontSize}px ${font}`
    const tx=pa.x+(textX/100)*pa.w, ty=pa.y+(textY/100)*pa.h; ctx.shadowColor='rgba(0,0,0,0.2)'; ctx.shadowBlur=4; ctx.fillText(text,tx,ty); ctx.shadowBlur=0
  },[shirtColor,text,font,fontSize,textX,textY,imgSrc,imgScale,imgX,imgY])

  const handleImageUpload=(e:React.ChangeEvent<HTMLInputElement>)=>{ const f=e.target.files?.[0]; if(!f) return; const r=new FileReader(); r.onload=(ev)=>setImgSrc(String(ev.target?.result)); r.readAsDataURL(f) }
  const resetDesign=()=>{ setText('YOUR TEXT'); setFont(FONTS[0]); setFontSize(48); setTextX(50); setTextY(25); setImgSrc(null); setImgScale(60); setImgX(50); setImgY(65) }
  const downloadPNG=()=>{ const a=document.createElement('a'); a.download=`FHIN-mockup-${Date.now()}.png`; a.href=canvasRef.current!.toDataURL('image/png'); a.click() }
  const saveDesign=async()=>{ const payload={ product:'Custom Tee', color:shirtColor, size, qty, design:{ text, font, fontSize, textX, textY, image: imgSrc?{scale:imgScale,x:imgX,y:imgY}:null }, printArea }
    const r=await fetch('/api/save-design',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)}); const d=await r.json(); alert(d.ok?'Design saved':'Failed to save') }
  const createShopifyCheckout=async()=>{ const payload={ product:'Custom Tee', color:shirtColor, size, qty, design:{ text, font, fontSize, textX, textY, image: imgSrc?{scale:imgScale,x:imgX,y:imgY}:null }, printArea }
    const s=await fetch('/api/save-design',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)}); const saved=await s.json(); if(!saved.ok){ alert('Failed to save design'); return }
    const attributes=[{key:'designId',value:String(saved.id)},{key:'color',value:String(shirtColor)},{key:'size',value:String(size)}]
    const r=await fetch('/api/create-checkout',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({qty,attributes})}); const data=await r.json()
    if(!data.ok){ alert(data.message||'Checkout error'); return } window.location.href=data.webUrl }

  return (<div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
    <motion.div initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:0.4}} className='card'>
      <div className='flex items-center justify-between mb-3'><h2 className='text-lg font-semibold'>Design Preview</h2>
        <div className='flex items-center gap-2'><button onClick={resetDesign} className='btn btn-ghost text-sm'><RotateCcw size={16}/> Reset</button>
          <button onClick={downloadPNG} className='btn btn-ghost text-sm'><Download size={16}/> Export PNG</button></div></div>
      <div className='w-full flex justify-center'><canvas ref={canvasRef} className='rounded-xl bg-[conic-gradient(at_20%_20%,#fafafa,white,#f5f5f5)] border border-neutral-200'/></div>
    </motion.div>
    <motion.div initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:0.1,duration:0.4}} className='card'>
      <h2 className='text-lg font-semibold mb-3'>Customize</h2>
      <section className='mb-5'><div className='mb-2 text-sm font-medium'>Shirt color</div>
        <div className='flex flex-wrap gap-2'>{SHIRT_COLORS.map(c=>(<button key={c.name} onClick={()=>setShirtColor(c.value)}
          className={`w-8 h-8 rounded-full border ${c.border?'border-neutral-300':'border-transparent'} ring-2 ${shirtColor===c.value?'ring-neutral-900':'ring-transparent'} focus:outline-none`} style={{background:c.value}} title={c.name}/>))}</div></section>
      <section className='grid grid-cols-3 gap-3 mb-6'>
        <div><label className='text-sm font-medium'>Size</label><select value={size} onChange={e=>setSize(e.target.value)} className='mt-1 block w-full rounded-xl border border-neutral-300 px-3 py-2'>{SIZES.map(s=><option key={s}>{s}</option>)}</select></div>
        <div><label className='text-sm font-medium'>Quantity</label><input type='number' min={1} max={999} value={qty} onChange={e=>setQty(parseInt(e.target.value||'1'))} className='mt-1 block w-full rounded-xl border border-neutral-300 px-3 py-2'/></div>
        <div className='flex items-end gap-2'><button onClick={saveDesign} className='w-full btn btn-ghost'><ShoppingCart size={16}/> Save design</button>
          <button onClick={createShopifyCheckout} className='w-full btn btn-primary'>Checkout (Shopify)</button></div>
      </section>
      <section className='mb-6'><div className='flex items-center gap-2 mb-2'><Type size={18}/><div className='text-sm font-medium'>Front text</div>
        <button onClick={()=>setText('')} className='ml-auto text-xs text-neutral-500 inline-flex items-center gap-1 hover:text-red-600'><Trash2 size={14}/>Clear</button></div>
        <input value={text} onChange={e=>setText(e.target.value)} placeholder='Add your text' className='w-full rounded-xl border border-neutral-300 px-3 py-2 mb-2'/>
        <div className='grid grid-cols-2 gap-3'><div><label className='text-sm'>Font family</label>
          <select value={font} onChange={e=>setFont(e.target.value)} className='mt-1 block w-full rounded-xl border border-neutral-300 px-3 py-2'>{FONTS.map(f=><option key={f} value={f}>{f.split(',')[0].replaceAll('"','')}</option>)}</select></div>
          <div><label className='text-sm'>Font size: {fontSize}px</label><input type='range' min={18} max={120} value={fontSize} onChange={e=>setFontSize(parseInt(e.target.value))} className='w-full'/></div>
          <div><label className='text-sm'>Text X: {textX}%</label><input type='range' min={0} max={100} value={textX} onChange={e=>setTextX(parseInt(e.target.value))} className='w-full'/></div>
          <div><label className='text-sm'>Text Y: {textY}%</label><input type='range' min={0} max={100} value={textY} onChange={e=>setTextY(parseInt(e.target.value))} className='w-full'/></div></div>
      </section>
      <section className='mb-1'><div className='flex items-center gap-2 mb-2'><ImageIcon size={18}/><div className='text-sm font-medium'>Upload logo / art</div>
        {imgSrc && (<button onClick={()=>setImgSrc(null)} className='ml-auto text-xs text-neutral-500 inline-flex items-center gap-1 hover:text-red-600'><Trash2 size={14}/>Remove</button>)}</div>
        <input type='file' accept='image/*' onChange={handleImageUpload} className='block w-full text-sm mb-3'/>
        <div className='grid grid-cols-2 gap-3'><div><label className='text-sm'>Image scale: {imgScale}%</label><input type='range' min={10} max={100} value={imgScale} onChange={e=>setImgScale(parseInt(e.target.value))} className='w-full'/></div>
          <div><label className='text-sm'>Image X: {imgX}%</label><input type='range' min={0} max={100} value={imgX} onChange={e=>setImgX(parseInt(e.target.value))} className='w-full'/></div>
          <div><label className='text-sm'>Image Y: {imgY}%</label><input type='range' min={0} max={100} value={imgY} onChange={e=>setImgY(parseInt(e.target.value))} className='w-full'/></div></div>
      </section>
      <p className='mt-5 text-xs text-neutral-500'>On Vercel, designs save to <code>/tmp</code> (serverless). Checkout uses Shopify-hosted payment.</p>
    </motion.div>
  </div>)
}