import { PhoneCall, Truck, Sparkles, Package, Flame, Car } from 'lucide-react'
import { Reveal } from './Reveal'

function Benefits() {
  const benefits = [
    { icon: PhoneCall, title: '24/7 Claims Hotline', desc: 'Always available, day or night' },
    { icon: Truck, title: 'Body Retrieval Services', desc: 'Prompt and dignified transport' },
    { icon: Sparkles, title: 'Embalming & Cosmetological Care', desc: 'Professional preparation' },
    { icon: Package, title: 'Casket (Based on Option)', desc: 'Choice based on your plan' },
    { icon: Flame, title: 'Viewing Equipment & Paraphernalia', desc: 'Everything needed for the wake' },
    { icon: Car, title: 'Hearse to Interment Site', desc: 'Appropriate transport included' },
  ]

  const scrollToForm = () => {
    const formEl = document.getElementById('quote-form')
    formEl?.scrollIntoView({ behavior: 'smooth', block: 'center' })

    // Konting delay bago i-focus, hihintayin munang matapos ang scroll animation
    setTimeout(() => {
      document.getElementById('fullname-input')?.focus()
    }, 600)
  }

  return (
    <section className="bg-white py-20">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal direction="up">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-brand-secondary font-semibold text-sm uppercase tracking-wide mb-2">
              What's Included
            </p>
            <h2 className="font-heading text-brand-primary text-3xl md:text-4xl font-extrabold mb-3">
              Memorial Service Benefits
            </h2>
            <p className="text-gray-600">
              Every Angelica Life Plan includes full memorial service coverage — so your family
              never has to worry about logistics during a difficult time.
            </p>
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 mb-14">
          {benefits.map((b, i) => {
            const Icon = b.icon
            return (
              <Reveal key={b.title} direction="up" delay={i * 80}>
                <div className="border border-gray-100 rounded-xl p-6 hover:shadow-lg hover:border-brand-secondary/30 transition h-full">
                  <div className="w-12 h-12 rounded-lg bg-brand-surface flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-brand-primary" strokeWidth={1.75} />
                  </div>
                  <h3 className="font-heading text-brand-primary font-bold text-lg mb-1">
                    {b.title}
                  </h3>
                  <p className="text-gray-500 text-sm">{b.desc}</p>
                </div>
              </Reveal>
            )
          })}
        </div>

        <Reveal direction="up">
          <div className="text-center">
            <button
              onClick={scrollToForm}
              className="bg-brand-accent text-brand-primary font-bold px-8 py-4 rounded-lg hover:opacity-90 transition inline-block"
            >
              Get My Free Quote
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default Benefits