import { useRef, useState } from 'react'
import { works } from '../data/works'

function VCard({ work }) {
  const videoRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [hovered, setHovered] = useState(false)

  const togglePlay = () => {
    if (!videoRef.current) return
    if (playing) {
      videoRef.current.pause()
      setPlaying(false)
    } else {
      videoRef.current.play()
      setPlaying(true)
    }
  }

  const openDrive = (e) => {
    e.stopPropagation()
    if (work.driveUrl && !work.driveUrl.includes('YOUR_ID'))
      window.open(work.driveUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="flex flex-col gap-2">
      {/* Portrait card — 9:16 */}
      <div
        className="group relative overflow-hidden cursor-pointer bg-zinc-900 rounded-sm w-full"
        style={{ aspectRatio: '9 / 16' }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onClick={togglePlay}
      >
        {/* VIDEO — plays inline */}
        {work.videoSrc && (
          <video
            ref={videoRef}
            src={work.videoSrc}
            className="absolute inset-0 w-full h-full object-cover"
            loop
            muted
            playsInline
            preload="metadata"
            onEnded={() => setPlaying(false)}
          />
        )}

        {/* gradient bg if no video loaded yet */}
        {!work.videoSrc && (
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(160deg, ${work.accent}99 0%, #0d0d0d 70%)`,
            }}
          />
        )}

        {/* dark overlay on hover */}
        <div className={`absolute inset-0 bg-black/30 transition-opacity duration-300 ${hovered || !playing ? 'opacity-100' : 'opacity-0'}`} />

        {/* center play/pause icon */}
        <div className={`absolute inset-0 flex items-center justify-center z-10 transition-opacity duration-300 ${hovered ? 'opacity-100' : 'opacity-0'}`}>
          <div className="w-14 h-14 rounded-full bg-white/15 border border-white/30 backdrop-blur-sm flex items-center justify-center">
            {playing ? (
              /* pause icon */
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
              </svg>
            ) : (
              /* play icon */
              <svg className="w-6 h-6 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </div>
        </div>

        {/* play dot — always visible bottom-left */}
        <div className="absolute bottom-3 left-3 z-10 w-7 h-7 rounded-full bg-black/60 border border-white/15 flex items-center justify-center">
          <svg className="w-3 h-3 text-white ml-px" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>

        {/* meta badge bottom-right */}
        <div className="absolute bottom-3 right-3 z-10 flex items-center gap-1 text-[10px] text-white/40">
          <span>{work.duration}</span>
          <span className="text-white/20">•</span>
          <span>MP4</span>
          <span className="text-white/20">•</span>
          <span>{work.year}</span>
        </div>

        {/* title + Drive button — slide up on hover */}
        <div className={`absolute bottom-0 left-0 right-0 z-10 bg-gradient-to-t from-black/90 to-transparent pt-10 pb-3 px-3 transition-transform duration-300 ${hovered ? 'translate-y-0' : 'translate-y-full'}`}>
          <p className="text-white text-sm font-semibold truncate mb-2">{work.title}</p>
          <button
            onClick={openDrive}
            className="text-[10px] text-white/60 border border-white/20 px-2.5 py-1 rounded-sm hover:border-[#e63c1e] hover:text-[#e63c1e] transition-colors"
          >
            Watch on Drive →
          </button>
        </div>
      </div>

      {/* label below */}
      <div>
        <p className="text-white text-sm font-medium leading-tight">{work.title}</p>
        <p className="text-white/35 text-xs mt-0.5">{work.duration} · MP4 · {work.year}</p>
      </div>
    </div>
  )
}

export default function SelectedWork() {
  return (
    <section id="work" className="bg-[#0a0a0a] py-16 border-t border-white/5">
      <div className="max-w-5xl mx-auto px-6">

        {/* header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-white/35 text-[10px] tracking-[0.3em] uppercase mb-1">Selected Work</p>
            <h2 className="text-white text-2xl font-black tracking-tight">Best of the reel.</h2>
          </div>
          <p className="text-white/25 text-xs hidden sm:block">Click card to preview</p>
        </div>

        {/* 4 portrait cards — 2 col mobile, 4 col desktop */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {works.map((work) => (
            <VCard key={work.id} work={work} />
          ))}
        </div>

      </div>
    </section>
  )
}
