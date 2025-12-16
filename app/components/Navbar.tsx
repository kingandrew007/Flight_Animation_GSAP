import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-6 py-6 flex justify-between items-center mix-blend-difference text-white">
      <Link href="/" className="text-2xl font-bold tracking-tighter">Hudson's</Link>
      
      <div className="hidden md:flex gap-8 font-mono text-xs tracking-widest uppercase">
        <Link href="/privacy" className="hover:text-blue-500 transition-colors">Privacy</Link>
        <Link href="/terms" className="hover:text-blue-500 transition-colors">Terms</Link>
        <Link href="/contact" className="hover:text-blue-500 transition-colors">Contact</Link>
      </div>
    </nav>
  )
}