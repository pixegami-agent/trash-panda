import Image from 'next/image';

export default function Home() {
  return (
    <main className="bg-gray-950 text-gray-100 min-h-screen">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-black bg-opacity-95 border-b border-red-900">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="metal-heading text-2xl text-red-500">🦝 TRASH PANDA</div>
          <ul className="hidden md:flex gap-8 metal-subheading text-sm">
            <li><a href="#services" className="hover:text-red-500 transition">Services</a></li>
            <li><a href="#pricing" className="hover:text-red-500 transition">Pricing</a></li>
            <li><a href="#testimonials" className="hover:text-red-500 transition">Reviews</a></li>
            <li><a href="#contact" className="hover:text-red-500 transition">Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-red-950 via-gray-950 to-gray-950 border-b-4 border-red-700 py-24">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="mb-8 text-6xl">🤘</div>
          <h1 className="metal-heading text-6xl md:text-7xl mb-4 text-red-500">
            TRASH PANDA
          </h1>
          <h2 className="metal-subheading text-2xl md:text-3xl mb-6 text-red-400">
            METAL GROOMING FOR BRUTAL RACCOONS
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            We don't just groom raccoons. We unleash their inner metalhead. 
            From trash-tier to stage-ready, we turn your trash panda into a rock god.
          </p>
          <button className="metal-button">
            🎸 BOOK NOW
          </button>
        </div>
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div className="text-center text-9xl transform -rotate-12">🎸</div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-950 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="metal-heading text-5xl text-red-500 mb-16 text-center">
            OUR BRUTAL SERVICES
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <div key={i} className="metal-card">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="metal-subheading text-xl text-red-400 mb-3">
                  {service.name}
                </h3>
                <p className="text-gray-400 mb-4">{service.description}</p>
                <p className="text-red-500 font-bold">${service.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-gray-950 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="metal-heading text-5xl text-red-500 mb-16 text-center">
            PRICE OF METAL
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            {pricing.map((tier, i) => (
              <div key={i} className={`metal-card ${i === 1 ? 'ring-2 ring-red-500 scale-105' : ''}`}>
                <h3 className="metal-subheading text-lg text-red-400 mb-4">{tier.name}</h3>
                <div className="text-3xl text-red-500 font-bold mb-6">${tier.price}</div>
                <ul className="space-y-2 text-sm text-gray-400 mb-6">
                  {tier.features.map((feat, j) => (
                    <li key={j}>✓ {feat}</li>
                  ))}
                </ul>
                <button className="metal-button w-full">SELECT</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 bg-gray-950 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="metal-heading text-5xl text-red-500 mb-16 text-center">
            WHAT THE METAL SAY
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((test, i) => (
              <div key={i} className="metal-card">
                <div className="text-red-500 text-2xl mb-4">★★★★★</div>
                <p className="text-gray-300 mb-4 italic">"{test.text}"</p>
                <p className="metal-subheading text-red-400 text-sm">{test.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-b from-gray-950 to-red-950 border-t-4 border-red-700">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="metal-heading text-5xl text-red-500 mb-8">MAKE YOUR APPOINTMENT</h2>
          <p className="text-lg text-gray-300 mb-8">
            Ready to transform your trash panda? Hit us up and we'll make it legendary.
          </p>
          <div className="space-y-4">
            <p className="text-xl"><span className="text-red-500 font-bold">📞</span> (555) PANDA-ROCK</p>
            <p className="text-xl"><span className="text-red-500 font-bold">📧</span> metal@trashpanda.rocks</p>
            <p className="text-xl"><span className="text-red-500 font-bold">📍</span> Sydney, Australia - The Metal Capital</p>
          </div>
          <button className="metal-button mt-8">CONTACT US NOW 🤘</button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-red-900 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-500 metal-subheading text-sm">
          <p>© 2026 TRASH PANDA METAL GROOMING. TURNING TRASH INTO TREASURE. 🦝🤘</p>
        </div>
      </footer>
    </main>
  );
}

const services = [
  {
    icon: '✂️',
    name: 'THE SHREDDER',
    description: 'Full grooming with metal edge. We sculpt your raccoon into a stage-ready beast.',
    price: 89,
  },
  {
    icon: '💅',
    name: 'CLAW POLISH BLITZ',
    description: 'Razor-sharp claws polished to a mirror shine. Pure metal aesthetic.',
    price: 45,
  },
  {
    icon: '🧴',
    name: 'TRASH ARMOR DETAIL',
    description: 'Deep clean + conditioning. Makes them shine like chrome on a Harley.',
    price: 65,
  },
  {
    icon: '🎨',
    name: 'PAINT JOB',
    description: 'Custom grooming designs. Red, black, or full metal patterns.',
    price: 120,
  },
  {
    icon: '👁️',
    name: 'MASK MASTERY',
    description: 'Those signature raccoon eyes get treated royal. They\'ll look intense.',
    price: 35,
  },
  {
    icon: '🦴',
    name: 'FULL ASSAULT',
    description: 'Everything. The ultimate trash panda transformation package.',
    price: 199,
  },
];

const pricing = [
  {
    name: 'NOVICE',
    price: 49,
    features: ['1 Grooming', 'Email Support', 'Standard Cut'],
  },
  {
    name: 'HEADBANGER',
    price: 99,
    features: ['4 Groomings/Month', 'Priority Support', 'Metal Design', 'Claw Polish'],
  },
  {
    name: 'METAL GOD',
    price: 199,
    features: ['Unlimited Groomings', '24/7 Support', 'Custom Designs', 'VIP Priority'],
  },
  {
    name: 'LEGEND',
    price: 299,
    features: ['Dedicated Groomer', 'Home Visits', 'Full Package', 'Lifetime Access'],
  },
];

const testimonials = [
  {
    text: 'My raccoon went from trash tier to legendary. Best grooming ever!',
    author: '- Rocky the Raccoon',
  },
  {
    text: 'The team really understands metal. My panda is now a headbanger.',
    author: '- Trash Panda Tim',
  },
  {
    text: 'Professional, brutal, and affordable. 10/10 would groom again.',
    author: '- Masked Marauder',
  },
];
