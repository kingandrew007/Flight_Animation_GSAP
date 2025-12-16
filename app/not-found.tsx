import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="h-screen w-full bg-black flex flex-col items-center justify-center text-white">
      <h1 className="text-[12rem] font-black leading-none tracking-tighter text-white/5 select-none">404</h1>
      <div className="absolute flex flex-col items-center">
        <p className="text-xl font-mono mb-8 text-blue-500">COORDINATES NOT FOUND</p>
        <Link 
          href="/" 
          className="px-8 py-3 border border-white/20 hover:bg-white hover:text-black transition-all duration-300 font-mono text-sm uppercase tracking-widest"
        >
          Return to Base
        </Link>
      </div>
    </div>
  )
}