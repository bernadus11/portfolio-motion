export default function About() {
  return (
    <section id="about" className="bg-[#0a0a0a] border-t border-white/5 py-14">
      <div className="max-w-5xl mx-auto px-6">
        <p className="text-white/40 text-[10px] tracking-[0.3em] uppercase mb-8">About</p>

        {/* foto KIRI, teks KANAN — teks di-center vertikal terhadap foto */}
        <div className="flex flex-col sm:flex-row gap-8 items-center">

          {/* Foto */}
          <div className="w-full sm:w-48 shrink-0">
            <div className="w-full overflow-hidden rounded-sm">
              <img
                src="/assets/VMg.png"
                alt="Visual Motion"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Teks — rata tengah vertikal */}
          <div className="flex-1">
            <p className="text-white/60 text-sm leading-relaxed">
              Visualmotionco is a motion design studio focused on code-driven animation. We build
              modern, high-impact motion graphics using Remotion and AI, for brands and agencies
              worldwide.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
