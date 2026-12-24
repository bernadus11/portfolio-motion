export default function Hero() {
  const scrollToWork = () => {
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="bg-[#0a0a0a] pt-14">
      <div className="max-w-5xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-8 items-center">

        {/* LEFT — headline */}
        <div>
          <h1 className="text-5xl md:text-6xl font-black text-white leading-[1.05] tracking-tight mb-4">
            Motion,<br />written in code.
          </h1>
          <p className="text-white/50 text-sm mb-8">
            Animations powered by Remotion + Claude.
          </p>
          <button
            onClick={scrollToWork}
            className="inline-flex items-center gap-2 bg-[#e63c1e] text-white text-sm font-medium px-5 py-2.5 hover:bg-[#c93318] transition-colors"
          >
            Start a project <span>→</span>
          </button>
        </div>

        {/* RIGHT — featured video */}
        <div className="relative group cursor-pointer" onClick={scrollToWork}>
          <div className="relative overflow-hidden bg-zinc-900 aspect-video">
            <video
              src="/assets/fitness-motion5.mp4"
              className="w-full h-full object-cover"
              autoPlay
              muted
              loop
              playsInline
            />

            {/* meta row — bottom right */}
            <div className="absolute bottom-2 right-2 flex items-center gap-1.5 text-white/50 text-[11px]">
              <span>00:10</span>
              <span>•</span>
              <span className="text-white/30">MP4</span>
              <span>•</span>
              <span className="text-white/30">2026</span>
            </div>
          </div>
        </div>

      </div>

      {/* thin divider */}
      <div className="max-w-5xl mx-auto px-6">
        <div className="border-t border-white/5" />
      </div>
    </section>
  )
}
