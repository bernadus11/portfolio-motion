const steps = [
  {
    num: '01.',
    title: 'Brief',
    desc: 'We understand your goals, audience and message.',
  },
  {
    num: '02.',
    title: 'Animate in code',
    desc: 'We bring ideas to life with Remotion and modern tools.',
  },
  {
    num: '03.',
    title: 'Deliver',
    desc: 'You get high-quality animations, ready for your campaign.',
  },
]

export default function Process() {
  return (
    <section id="process" className="bg-[#0a0a0a] border-t border-white/5 py-14">
      <div className="max-w-5xl mx-auto px-6">
        <p className="text-white/40 text-[10px] tracking-[0.3em] uppercase mb-10">Our Process</p>

        {/* 3 columns with vertical dividers — exactly like reference */}
        <div className="grid grid-cols-1 sm:grid-cols-3">
          {steps.map((s, i) => (
            <div
              key={i}
              className={`py-4 pr-10 ${i > 0 ? 'sm:pl-10 sm:border-l border-white/10' : ''}`}
            >
              <p className="text-[#e63c1e] text-3xl font-black mb-2">{s.num}</p>
              <p className="text-white font-bold text-lg mb-2">{s.title}</p>
              <p className="text-white/40 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
