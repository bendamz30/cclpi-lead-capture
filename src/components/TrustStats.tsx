import { Reveal } from './Reveal'

function TrustStats() {
  const stats = [
    { number: '52,000+', label: 'Policyholders Nationwide' },
    { number: '₱2.1B', label: 'Gross Contract Price' },
    { number: '400+', label: 'Accredited Mortuaries' },
    { number: '₱270', label: 'Starting Monthly Rate' },
  ]

  return (
    <section className="bg-brand-primary py-10">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {stats.map((stat, i) => (
          <Reveal key={stat.label} direction="up" delay={i * 100}>
            <div>
              <p className="font-heading text-brand-accent text-3xl md:text-4xl font-extrabold">
                {stat.number}
              </p>
              <p className="text-white/80 text-sm mt-1 font-sans">
                {stat.label}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default TrustStats