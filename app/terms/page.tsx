export default function TermsPage() {
  return (
    <main className="w-full min-h-screen bg-black text-neutral-300 pt-32 pb-24 px-6">
      <div className="max-w-3xl mx-auto">
        
        <div className="mb-16 border-b border-white/10 pb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">TERMS OF SERVICE</h1>
          <p className="font-mono text-sm text-blue-500 uppercase tracking-widest">Effective Date: December 2025</p>
        </div>

        <div className="space-y-12 font-light leading-relaxed">
          
          <section>
            <h2 className="text-white text-xl font-mono mb-4 uppercase">01. Acceptance</h2>
            <p>
              By accessing the BIM LOD Visualizer, you agree to be bound by these Terms of Service. 
              If you disagree with any part of the terms, you may not access the visualization tools.
            </p>
          </section>

          <section>
            <h2 className="text-white text-xl font-mono mb-4 uppercase">02. Intellectual Property</h2>
            <p>
              The 3D assets, LOD sequences, and flight animations presented are the exclusive property of INVERSA. 
              Unauthorized reproduction, reverse engineering of the WebGL rendering pipeline, or data scraping is strictly prohibited.
            </p>
          </section>

          <section>
            <h2 className="text-white text-xl font-mono mb-4 uppercase">03. Limitation of Liability</h2>
            <p>
              The visualization is provided "as is". We make no warranties regarding the accuracy of the structural 
              integrity represented in the LOD 100-500 models for actual construction purposes.
            </p>
          </section>

        </div>
      </div>
    </main>
  )
}