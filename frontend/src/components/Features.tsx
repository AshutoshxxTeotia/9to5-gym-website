const features = [
  {
    icon: '🏋️',
    title: 'World-Class Equipment',
    desc: 'Over 200 pieces of premium gear including free weights, machines, and functional training zones. Always maintained, never crowded.',
  },
  {
    icon: '🧑‍💼',
    title: 'Expert Personal Trainers',
    desc: 'Certified trainers with nutrition expertise design programs tailored to your exact goals — whether you want to bulk, cut, or just stay consistent.',
  },
  {
    icon: '🔥',
    title: '30+ Weekly Classes',
    desc: 'From HIIT and yoga to boxing and spinning. Classes designed for all fitness levels, 6 AM to 10 PM every day.',
  },
  {
    icon: '📊',
    title: 'Progress Tracking',
    desc: 'Track every session, monitor body metrics, and get AI-powered insights to keep improving week after week.',
  },
  {
    icon: '🥗',
    title: 'Nutrition Guidance',
    desc: 'Pro and Elite members get access to certified nutritionists and personalized diet plans that actually work.',
  },
  {
    icon: '🏆',
    title: 'Community & Events',
    desc: 'Monthly challenges, transformation contests, and member events. Because fitness is better together.',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 px-4 bg-brand-charcoal">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-brand-orange font-semibold text-sm uppercase tracking-widest mb-3">Why Choose Us</p>
          <h2 className="section-title">Everything you need to <span className="text-brand-orange">level up</span></h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            9to5 isn't just a gym. It's an ecosystem built to get you real results.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div key={f.title} className="card hover:border-brand-orange/50 hover:-translate-y-1 transition-all duration-300 group">
              <div className="text-4xl mb-4">{f.icon}</div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-brand-orange transition-colors">{f.title}</h3>
              <p className="text-gray-400 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
