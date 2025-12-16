'use client'

import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function FlightAnimation() {
  const containerRef = useRef<HTMLDivElement>(null)
  const planeRef = useRef<HTMLImageElement>(null)
  
  // Content Groups
  const contentSet1Ref = useRef<HTMLDivElement>(null)
  const contentSet2Ref = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (!containerRef.current || !planeRef.current) return

    const mm = gsap.matchMedia()

    // ----------------------------------------------------------------
    // DESKTOP ANIMATION (> 768px)
    // ----------------------------------------------------------------
    mm.add("(min-width: 768px)", () => {
      
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=500%", 
          scrub: 1,      
          pin: true,     
        }
      })

      // Phase 1: Enter from Bottom (Huge) -> Center
      tl.fromTo(planeRef.current, 
        { scale: 2.5, y: '110vh' }, 
        { scale: 1, y: '5vh', duration: 2, ease: "power2.out" }
      )

      // Phase 2: Show Content Set 1
      tl.fromTo(contentSet1Ref.current, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1 })
      tl.to({}, { duration: 1 }) 

      // Phase 3: Swap Content
      tl.to(contentSet1Ref.current, { opacity: 0, y: -50, duration: 1 })
      tl.to(planeRef.current, { scale: 1.1, duration: 1.5, ease: "none" }, "<")
      tl.fromTo(contentSet2Ref.current, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1 }, "<0.5")
      tl.to({}, { duration: 1 })

      // Phase 4: Exit Content
      tl.to(contentSet2Ref.current, { opacity: 0, y: -50, duration: 1 })

      // --- NEW PREMIUM EXIT (Feathered Fade) ---
      // Instead of pixelating, we lift it up and blur it out (Feather effect)
      tl.to(planeRef.current, { 
        y: "-30vh",       // Move Up
        opacity: 0,       // Fade out
        filter: "blur(20px)", // Feather/Motion Blur effect
        scale: 1.2,       // Slight growth for momentum
        duration: 2,
        ease: "power2.in"
      }, ">")
    })

    // ----------------------------------------------------------------
    // MOBILE ANIMATION (< 768px) - HUGE FLYOVER
    // ----------------------------------------------------------------
    mm.add("(max-width: 767px)", () => {
      
      // 1. HUGE PLANE FLYOVER
      gsap.fromTo(planeRef.current, 
        { 
          y: '60vh',    // Start below
          scale: 3.5,   // <--- MASSIVE
          opacity: 1
        },
        {
          y: '-120vh',  // Fly completely off top
          scale: 3.5,   
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top", 
            end: "bottom top", 
            scrub: 0.5, // Faster scrub so it doesn't block text too long
          }
        }
      )

      // 2. CONTENT FADES 
      // We ensure text is visible longer and centered
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          pin: true 
        }
      })

      // Set 1 (Appears immediately)
      tl.to(contentSet1Ref.current, { opacity: 1, duration: 0.5 }) 
      tl.to({}, { duration: 2 }) // Hold
      tl.to(contentSet1Ref.current, { opacity: 0, duration: 0.5 })
      
      // Set 2 (Appears after plane passes mostly)
      tl.to(contentSet2Ref.current, { opacity: 1, duration: 0.5 })
      tl.to({}, { duration: 2 }) // Hold
      tl.to(contentSet2Ref.current, { opacity: 0, duration: 0.5 })
    })

  }, { scope: containerRef })

  return (
    <div ref={containerRef} className="relative h-screen w-full bg-neutral-950 overflow-hidden flex items-center justify-center">
      
      {/* BACKGROUND TITLE */}
      <h1 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15vw] font-black text-white/5 whitespace-nowrap select-none z-0">
        GULFSTREAM
      </h1>

      {/* --- CONTENT SET 1 (Z-10: Behind Plane) --- */}
      <div ref={contentSet1Ref} className="absolute inset-0 z-10 w-full h-full pointer-events-none opacity-0 flex flex-col md:block justify-center items-center">
        {/* Mobile: Centered, bright white text with drop shadow to pop against plane if overlapping */}
        <div className="md:absolute md:left-[10%] md:top-1/2 md:-translate-y-1/2 md:text-right text-center mb-16 md:mb-0 px-4">
          <h3 className="text-blue-500 text-xs md:text-sm font-mono tracking-widest mb-2">MAX SPEED</h3>
          <p className="text-5xl md:text-5xl font-light text-white drop-shadow-lg">MACH 0.925</p>
        </div>
        <div className="md:absolute md:right-[10%] md:top-1/2 md:-translate-y-1/2 md:text-left text-center px-4 mt-8 md:mt-0">
          <h3 className="text-blue-500 text-xs md:text-sm font-mono tracking-widest mb-2">MAX RANGE</h3>
          <p className="text-5xl md:text-5xl font-light text-white drop-shadow-lg">7,500 NM</p>
        </div>
      </div>

      {/* --- CONTENT SET 2 (Z-10: Behind Plane) --- */}
      <div ref={contentSet2Ref} className="absolute inset-0 z-10 w-full h-full pointer-events-none opacity-0 flex flex-col md:block justify-center items-center">
        <div className="md:absolute md:left-[15%] md:top-1/3 md:text-left text-center max-w-xs mb-16 md:mb-0 px-6">
          <h3 className="text-neutral-500 text-xs md:text-sm font-mono tracking-widest mb-2 md:mb-4">CABIN ALTITUDE</h3>
          <p className="text-2xl md:text-2xl font-light text-white leading-relaxed drop-shadow-md">
            Lowest cabin altitude in the industry.
          </p>
        </div>
        <div className="md:absolute md:right-[15%] md:bottom-1/3 md:text-right text-center max-w-xs px-6 mt-8 md:mt-0">
          <h3 className="text-neutral-500 text-xs md:text-sm font-mono tracking-widest mb-2 md:mb-4">AVIONICS</h3>
          <p className="text-2xl md:text-2xl font-light text-white leading-relaxed drop-shadow-md">
            Touch-screen active control.
          </p>
        </div>
      </div>

      {/* --- THE PLANE (Z-20: Over Content) --- */}
      {/* "flight should go over the content in mobile mode" */}
      <div className="relative z-20 w-[100vw] md:w-[85vw] max-w-[1200px] aspect-[16/9] flex items-center justify-center pointer-events-none">
        <img 
          ref={planeRef}
          src="https://cdn.prod.website-files.com/68b57ef5ef86011d9b251e8e/68d271e6fb5a0b3f61e86592_img_jet-v.2.webp"
          alt="Luxury Jet"
          className="object-contain w-full h-full drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
          style={{ willChange: 'transform, opacity, filter' }}
        />
      </div>

    </div>
  )
}