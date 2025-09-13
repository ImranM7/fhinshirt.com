import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'FHINtShirt — Custom Apparel',
  description: 'Design and order custom T‑shirts, hoodies, hats, and totes.'
}
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='en'><body>
      <header className='sticky top-0 z-10 backdrop-blur border-b border-neutral-200 bg-white/70'>
        <div className='container py-3 flex items-center justify-between'>
          <div className='flex items-center gap-3'><div className='w-9 h-9 rounded-2xl bg-neutral-900'/><div className='font-semibold text-lg'>FHINtShirt</div></div>
          <nav className='text-sm text-neutral-600 flex items-center gap-4'>
            <a href='/' className='hover:underline'>Create</a>
            <a href='/products' className='hover:underline'>Products</a>
            <a href='/orders' className='hover:underline'>My Orders</a>
          </nav>
        </div>
      </header>
      <main className='container py-6'>{children}</main>
      <footer className='container pb-10 pt-2 text-xs text-neutral-500'>© {new Date().getFullYear()} FHIN</footer>
    </body></html>
  )
}