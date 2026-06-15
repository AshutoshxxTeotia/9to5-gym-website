const testimonials = [
  {
    name: 'Arjun Kapoor',
    role: 'Software Engineer',
    avatar: 'AK',
    text: 'Lost 18kg in 5 months. The trainers at 9to5 genuinely care about your progress. The Pro plan is the best investment I\'ve made.',
    rating: 5,
  },
  {
    name: 'Sneha Rao',
    role: 'Marketing Manager',
    avatar: 'SR',
    text: 'I\'ve been to 6 gyms in Mumbai. None compare to 9to5. The equipment is always in perfect condition and the classes are actually fun.',
    rating: 5,
  },
  {
    name: 'Vikram Mehta',
    role: 'Business Owner',
    avatar: 'VM',
    text: 'The Elite membership is worth every rupee. My PT sessions completely transformed my approach to fitness. Down 25kg and counting.',
    rating: 5,
  },
  {
    name: 'Pooja Nair',
    role: 'Teacher',
    avatar: 'PN',
    text: 'Started with the Starter plan and upgraded to Pro within a month. The group classes are incredible — I look forward to coming every day.',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 px-4 bg-brand-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-brand-orange font-semibold text-sm uppercase tracking-widest mb-3">Testimonials</p>
          <h2 className="section-title">Real members, <span className="text-brand-orange">real results</span></h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="card hover:border-brand-orange/40 transition-all duration-300">
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <span key={i} className="text-brand-orange">★</span>
                ))}
              </div>
              <p className="text-gray-300 leading-relaxed mb-6">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-orange/20 border border-brand-orange/40 flex items-center justify-center text-brand-orange font-bold text-sm">
                  {t.avatar}
                </div>
                <div>
                  <div className="font-semibold text-sm">{t.name}</div>
                  <div className="text-gray-500 text-xs">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
