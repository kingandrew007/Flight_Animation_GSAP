export default function PrivacyPage() {
  return (
    <main className="w-full min-h-screen bg-black text-neutral-300 pt-32 pb-24 px-6">
      <div className="max-w-3xl mx-auto">
        
        {/* Header */}
        <div className="mb-16 border-b border-white/10 pb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">PRIVACY PROTOCOL</h1>
          <p className="font-mono text-sm text-blue-500 uppercase tracking-widest">Last Updated: December 2025</p>
        </div>

        {/* Content Blocks */}
        <div className="space-y-12 font-light leading-relaxed">
          
          <section>
            <h2 className="text-white text-xl font-mono mb-4 uppercase">01. Data Collection</h2>
            <p>
              We collect minimal data to ensure the optimal rendering of LOD (Level of Development) models. 
              This includes IP addresses for regional CDN optimization and browser WebGL capabilities for rendering performance.
            </p>
          </section>

          <section>
            <h2 className="text-white text-xl font-mono mb-4 uppercase">02. Usage of Information</h2>
            <p>
              Data is processed strictly to enhance the visualization experience. We do not sell, trade, or otherwise transfer 
              your personally identifiable information to outside parties, except to trusted third parties who assist us 
              in operating our website (e.g., Vercel, AWS).
            </p>
          </section>

          <section>
            <h2 className="text-white text-xl font-mono mb-4 uppercase">03. Cookies & Local Storage</h2>
            <p>
              We use local storage to persist your visualization settings (LOD preferences, lighting configurations). 
              These are strictly necessary for the technical function of the application.
            </p>
          </section>

          <section>
            <h2 className="text-white text-xl font-mono mb-4 uppercase">04. Contact</h2>
            <p>
              For privacy-specific inquiries regarding our BIM datasets, please contact:
              <br />
              <a href="mailto:legal@inversa.com" className="text-white hover:text-blue-500 underline decoration-blue-500/50 underline-offset-4 mt-2 inline-block transition-colors">
                legal@inversa.com
              </a>
            </p>
          </section>

        </div>
      </div>
    </main>
  )
}