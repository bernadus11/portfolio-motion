export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-white/5 py-6">
      <div className="max-w-5xl mx-auto px-6 flex items-center justify-between">
        <span className="text-white/20 text-xs">Visualmotionco</span>
        <span className="text-white/20 text-xs">© {new Date().getFullYear()}</span>
      </div>
    </footer>
  )
}
