import { useState } from 'react'
import bannerBg from '../assets/banner-bg.png'
import angelicaLogo from '../assets/angelica.png'
import { Reveal } from './Reveal'

function Hero() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [plan, setPlan] = useState('Not sure yet — recommend one for me')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: fire Facebook Pixel "Lead" event here later
    // TODO: send this lead (name, phone, plan) to n8n webhook for our own tracking/backup
    window.location.href = 'https://www.cclpiquotation.app/'
  }

  return (
    <section
      className="relative min-h-screen bg-cover bg-center flex items-center overflow-hidden"
      style={{ backgroundImage: `url(${bannerBg})` }}
    >
      {/* Gradient overlay para readable yung text sa taas ng image */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#013F99] via-[#013F99]/70 to-[#013F99]/20 pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center py-16 w-full">

        {/* LEFT - Logo + Headline */}
        <Reveal direction="left">
          <div>
            <img
              src={angelicaLogo}
              alt="Angelica Life Plan"
              className="h-20 md:h-28 w-auto mb-6"
            />

            <p className="text-brand-accent font-semibold text-sm uppercase tracking-wide mb-3">
              The First Pre-Need Company in Mindanao
            </p>
            <h1 className="font-heading text-white text-4xl md:text-5xl font-extrabold leading-tight mb-4">
              Protect Your Family, Starting at Php 270/month
            </h1>
            <p className="font-sans text-white/85 text-lg mb-6">
              The Angelica Life Plan gives your family lifetime memorial and life coverage,
              paid over just 7 or 10 years. Pay once, protect for life.
            </p>

            <ul className="space-y-2 mb-6">
              <li className="flex items-center gap-2 text-white/90 font-sans">
                <span className="text-brand-accent font-bold">✓</span> 52,000+ Policyholders Nationwide
              </li>
              <li className="flex items-center gap-2 text-white/90 font-sans">
                <span className="text-brand-accent font-bold">✓</span> 400+ Accredited Mortuaries Nationwide
              </li>
              <li className="flex items-center gap-2 text-white/90 font-sans">
                <span className="text-brand-accent font-bold">✓</span> 24/7 Claims Hotline
              </li>
            </ul>
          </div>
        </Reveal>

        {/* RIGHT - Form (white card, elevated para readable sa ibabaw ng image) */}
        <Reveal direction="right" delay={150}>
          <div id="quote-form" className="bg-white/60 backdrop-blur-md rounded-2xl shadow-2xl p-8 border border-white/40">
            <h2 className="font-heading text-brand-primary text-2xl font-bold mb-1">
              Get Your Free Quote
            </h2>
            <p className="text-gray-500 text-sm mb-6">
              Fill out the form below, then complete your quote on the next step.
            </p>

            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Full Name
                </label>
                <input
                id="fullname-input"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Juan Dela Cruz"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-secondary"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="09XX XXX XXXX"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-secondary"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Preferred Plan
                </label>
                <select
                  value={plan}
                  onChange={(e) => setPlan(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-secondary"
                >
                  <option>Not sure yet — recommend one for me</option>
                  <option>Angelica 7 Years</option>
                  <option>Angelica 10 Years</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-brand-accent text-brand-primary font-bold py-3 rounded-lg hover:opacity-90 transition"
              >
                Get My Free Quote
              </button>

              <p className="text-xs text-gray-400 text-center">
                By submitting, you agree to be contacted by a CCLPI agent.
              </p>
            </form>
          </div>
        </Reveal>

      </div>

      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-brand-accent via-transparent to-transparent opacity-30" />
    </section>
  )
}

export default Hero