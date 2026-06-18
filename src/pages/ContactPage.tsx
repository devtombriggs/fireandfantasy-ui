import { Mail, Video, Camera } from 'lucide-react'
import ParchmentSection from '@/components/ParchmentSection'
import Footer from '@/components/Footer'

const subjects = [
  'General Enquiry',
  'Recipe Suggestion',
  'Collaboration',
  'Foraging Question',
  'Press & Media',
  'Other',
]

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative flex items-end pb-14 md:pb-20 pt-28 md:pt-32 px-6 md:px-8 min-h-[40vh] md:min-h-[45vh]"
        style={{
          background: `
            radial-gradient(ellipse 60% 70% at 50% 100%, rgba(217,119,6,0.10) 0%, transparent 65%),
            #0F0F0F
          `,
        }}
      >
        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <p className="font-ui text-xs tracking-[0.4em] uppercase text-ember/70 mb-4">Send a Raven</p>
          <h1 className="font-heading text-4xl sm:text-6xl lg:text-8xl font-black text-cream tracking-widest leading-none mb-5">
            Contact
          </h1>
          <div className="w-16 h-px bg-ember mb-5" />
          <p className="font-body italic text-cream/60 max-w-xl text-lg leading-relaxed">
            Questions, collaborations, recipe suggestions — the fire is always lit.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Form + info */}
      <ParchmentSection>
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Form */}
            <div className="lg:col-span-2">
              <p className="font-ui text-xs tracking-[0.3em] uppercase text-ink/50 mb-8">Send a Message</p>
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block font-ui text-xs tracking-wider uppercase text-ink/60 mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      placeholder="Your name"
                      className="w-full bg-white/50 border border-ink/20 px-4 py-3 font-body text-sm text-ink placeholder-ink/35 outline-none focus:border-ember/50 transition-colors duration-200"
                    />
                  </div>
                  <div>
                    <label className="block font-ui text-xs tracking-wider uppercase text-ink/60 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      placeholder="your@email.com"
                      className="w-full bg-white/50 border border-ink/20 px-4 py-3 font-body text-sm text-ink placeholder-ink/35 outline-none focus:border-ember/50 transition-colors duration-200"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-ui text-xs tracking-wider uppercase text-ink/60 mb-2">
                    Subject
                  </label>
                  <div className="relative">
                    <select className="w-full appearance-none bg-white/50 border border-ink/20 px-4 py-3 font-ui text-sm text-ink outline-none focus:border-ember/50 transition-colors duration-200 cursor-pointer pr-10">
                      <option value="">Select a subject...</option>
                      {subjects.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                    <svg width="12" height="8" viewBox="0 0 12 8" className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" fill="none">
                      <path d="M1 1l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="text-ink/50" />
                    </svg>
                  </div>
                </div>

                <div>
                  <label className="block font-ui text-xs tracking-wider uppercase text-ink/60 mb-2">
                    Message
                  </label>
                  <textarea
                    rows={6}
                    placeholder="Your message..."
                    className="w-full bg-white/50 border border-ink/20 px-4 py-3 font-body text-sm text-ink placeholder-ink/35 outline-none focus:border-ember/50 transition-colors duration-200 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="font-ui text-sm tracking-widest uppercase px-8 py-4 bg-ember text-ink font-semibold hover:bg-fire transition-colors duration-200"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact info */}
            <div>
              <p className="font-ui text-xs tracking-[0.3em] uppercase text-ink/50 mb-8">Find Us</p>
              <div className="space-y-6">
                <div className="flex items-start gap-3">
                  <Mail size={16} className="text-ember/70 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-ui text-xs tracking-wider uppercase text-ink/50 mb-1">Email</p>
                    <p className="font-body text-sm text-ink/80">hello@fireandfantasy.co.uk</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-ink/15">
                  <p className="font-ui text-xs tracking-[0.3em] uppercase text-ink/50 mb-4">Follow the Fire</p>
                  <div className="space-y-3">
                    {[
                      { label: 'YouTube', Icon: Video, handle: '@FireAndFantasy' },
                      { label: 'Instagram', Icon: Camera, handle: '@fire.and.fantasy' },
                    ].map(({ label, Icon, handle }) => (
                      <a
                        key={label}
                        href="#"
                        className="flex items-center gap-3 group/social"
                      >
                        <div className="w-8 h-8 border border-ink/20 flex items-center justify-center group-hover/social:border-ember/40 transition-colors duration-200">
                          <Icon size={14} className="text-ink/50 group-hover/social:text-ember transition-colors duration-200" />
                        </div>
                        <div>
                          <p className="font-ui text-xs tracking-wider uppercase text-ink/50 group-hover/social:text-ember transition-colors duration-200">{label}</p>
                          <p className="font-body text-xs text-ink/40">{handle}</p>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-ink/15">
                  <p className="font-body text-sm italic text-ink/55 leading-relaxed">
                    We read every message. Response times vary — the fire doesn't always cooperate.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </ParchmentSection>

      <Footer />
    </>
  )
}
