const navLinks = ['Home', 'Recipes', 'Worlds', 'Foraging', 'Videos', 'About']

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-cream/10">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h2 className="font-heading text-2xl font-bold text-ember tracking-widest mb-3">
              Fire <span className="text-cream">&</span> Fantasy
            </h2>
            <p className="font-body text-sm italic text-cream/50 leading-relaxed max-w-xs">
              Fantasy foods, foraged feasts, cooked over flame. An ancient cookbook for the modern adventurer.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-ui text-xs tracking-[0.3em] uppercase text-cream/40 mb-5">Explore</h3>
            <ul className="space-y-3 list-none p-0 m-0">
              {navLinks.map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="font-ui text-sm text-cream/60 hover:text-ember transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h3 className="font-ui text-xs tracking-[0.3em] uppercase text-cream/40 mb-5">Follow the Fire</h3>
            <div className="flex gap-4">
              {['YouTube', 'Instagram', 'TikTok'].map((platform) => (
                <a
                  key={platform}
                  href="#"
                  className="font-ui text-xs tracking-widest uppercase text-cream/50 hover:text-ember transition-colors duration-200 border border-cream/20 hover:border-ember/50 px-3 py-2"
                >
                  {platform}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-cream/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-ui text-xs text-cream/30">
            © {new Date().getFullYear()} Fire & Fantasy. All rights reserved.
          </p>
          <div className="w-8 h-px bg-ember/40" />
          <p className="font-body text-xs italic text-cream/20">
            "Not all those who wander are lost — some are just looking for dinner."
          </p>
        </div>
      </div>
    </footer>
  )
}
