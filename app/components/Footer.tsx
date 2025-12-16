import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="w-full bg-black text-white py-24 px-6 relative z-30 border-t border-white/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        
        {/* Column 1: Brand */}
        <div className="col-span-1 md:col-span-2">
          <h2 className="text-6xl font-bold tracking-tighter mb-6">Hudson's</h2>
          <p className="text-neutral-400 max-w-sm font-light">
            Redefining the altitude of luxury. Engineering the impossible for the visionaries of tomorrow.
          </p>
        </div>

        {/* Column 2: Links */}
        <div>
          <h4 className="text-sm font-mono text-neutral-500 mb-6 uppercase tracking-widest">Navigation</h4>
          <ul className="space-y-4 text-lg font-light">
            <li>
                {/* Updated to link to sections or pages if you build them */}
                <Link href="/" className="hover:text-blue-500 transition-colors">Home</Link>
            </li>
            <li>
                {/* Assuming these might be future pages, kept as '#' for now or link to sections */}
                <Link href="/#projects" className="hover:text-blue-500 transition-colors">Projects</Link>
            </li>
            <li>
                <Link href="/#services" className="hover:text-blue-500 transition-colors">Services</Link>
            </li>
            <li>
                {/* THIS NOW WORKS */}
                <Link href="/contact" className="hover:text-blue-500 transition-colors">Contact</Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Contact */}
        <div>
          <h4 className="text-sm font-mono text-neutral-500 mb-6 uppercase tracking-widest">Inquiries</h4>
          <p className="text-2xl font-light mb-2">+1 (800) 555-0199</p>
          <a href="mailto:fly@inversa.com" className="text-neutral-400 hover:text-white transition-colors">
            fly@inversa.com
          </a>
        </div>

      </div>

      <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between text-neutral-600 text-sm">
        <p>© 2025 INVERSA AVIATION. All rights reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0 font-mono uppercase tracking-wider">
          {/* THESE NOW WORK */}
          <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  )
}