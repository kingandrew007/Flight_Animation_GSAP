'use client'

import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

export default function ContactPage() {
  const containerRef = useRef<HTMLDivElement>(null)
  const formRef = useRef<HTMLFormElement>(null)

  useGSAP(() => {
    // Animate elements in like a terminal booting up
    const tl = gsap.timeline()
    
    tl.fromTo(".contact-line", 
      { scaleX: 0 }, 
      { scaleX: 1, duration: 1, ease: "power2.inOut", stagger: 0.1 }
    )
    
    tl.fromTo(".contact-reveal",
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.1 },
      "-=0.5"
    )

  }, { scope: containerRef })

  return (
    <main ref={containerRef} className="w-full min-h-screen bg-neutral-950 text-white pt-32 pb-24 px-6 relative overflow-hidden">
      
      {/* Background Grid Lines */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute left-1/4 h-full w-[1px] bg-neutral-700 contact-line origin-top"></div>
        <div className="absolute right-1/4 h-full w-[1px] bg-neutral-700 contact-line origin-bottom"></div>
        <div className="absolute top-1/3 w-full h-[1px] bg-neutral-700 contact-line origin-left"></div>
      </div>

      <div className="max-w-5xl mx-auto relative z-10 grid grid-cols-1 md:grid-cols-2 gap-16">
        
        {/* Left: Info */}
        <div className="contact-reveal">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-8 leading-[0.9]">
            INITIATE<br />UPLINK
          </h1>
          
          <div className="space-y-12 font-mono text-sm tracking-widest">
            <div>
              <h3 className="text-neutral-500 mb-2">COORDINATES</h3>
              <p className="text-xl">DUBAI, UAE</p>
              <p className="text-neutral-400">Design District, Bld 4</p>
            </div>

            <div>
              <h3 className="text-neutral-500 mb-2">FREQUENCY</h3>
              <p className="text-xl">+971 50 000 0000</p>
              <a href="mailto:fly@inversa.com" className="text-blue-500 hover:text-white transition-colors">
                FLY@INVERSA.COM
              </a>
            </div>
          </div>
        </div>

        {/* Right: The Form */}
        <form ref={formRef} className="space-y-8 contact-reveal bg-white/5 p-8 border border-white/10 backdrop-blur-sm">
          
          <div className="group">
            <label className="block font-mono text-xs text-blue-500 mb-2 tracking-widest group-focus-within:text-white transition-colors">
              IDENTIFICATION / NAME
            </label>
            <input 
              type="text" 
              className="w-full bg-transparent border-b border-white/20 py-2 text-xl focus:outline-none focus:border-blue-500 transition-colors placeholder-white/20"
              placeholder="ENTER FULL NAME"
            />
          </div>

          <div className="group">
            <label className="block font-mono text-xs text-blue-500 mb-2 tracking-widest group-focus-within:text-white transition-colors">
              COMM CHANNEL / EMAIL
            </label>
            <input 
              type="email" 
              className="w-full bg-transparent border-b border-white/20 py-2 text-xl focus:outline-none focus:border-blue-500 transition-colors placeholder-white/20"
              placeholder="NAME@COMPANY.COM"
            />
          </div>

          <div className="group">
            <label className="block font-mono text-xs text-blue-500 mb-2 tracking-widest group-focus-within:text-white transition-colors">
              MISSION BRIEF / MESSAGE
            </label>
            <textarea 
              rows={4}
              className="w-full bg-transparent border-b border-white/20 py-2 text-xl focus:outline-none focus:border-blue-500 transition-colors placeholder-white/20 resize-none"
              placeholder="PROJECT DETAILS..."
            />
          </div>

          <button 
            type="submit" 
            className="w-full py-6 bg-white text-black font-bold tracking-widest hover:bg-blue-600 hover:text-white transition-all duration-300 uppercase mt-8"
          >
            Transmit Data
          </button>

        </form>

      </div>
    </main>
  )
}