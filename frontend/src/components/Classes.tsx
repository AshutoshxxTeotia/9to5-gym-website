const classes = [
  { name: 'HIIT Blast', time: '6:00 AM', trainer: 'Ravi Sharma', spots: 12, tag: 'High Intensity' },
  { name: 'Power Yoga', time: '7:30 AM', trainer: 'Priya Menon', spots: 15, tag: 'Flexibility' },
  { name: 'Spin Cycle', time: '9:00 AM', trainer: 'Akash Nair', spots: 20, tag: 'Cardio' },
  { name: 'Strength Circuit', time: '6:00 PM', trainer: 'Deepak Singh', spots: 10, tag: 'Strength' },
  { name: 'Boxing Basics', time: '7:00 PM', trainer: 'Sameer Ali', spots: 8, tag: 'Combat' },
  { name: 'Pilates Core', time: '8:00 PM', trainer: 'Neha Patel', spots: 14, tag: 'Core' },
];

const tagColors: Record<string, string> = {
  'High Intensity': 'bg-red-500/20 text-red-400',
  'Flexibility': 'bg-green-500/20 text-green-400',
  'Cardio': 'bg-blue-500/20 text-blue-400',
  'Strength': 'bg-yellow-500/20 text-yellow-400',
  'Combat': 'bg-purple-500/20 text-purple-400',
  'Core': 'bg-cyan-500/20 text-cyan-400',
};

export default function Classes() {
  return (
    <section id="classes" className="py-24 px-4 bg-brand-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-brand-orange font-semibold text-sm uppercase tracking-widest mb-3">Schedule</p>
          <h2 className="section-title">Today's <span className="text-brand-orange">Classes</span></h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Something for every fitness goal, every hour of the day.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {classes.map((c) => (
            <div key={c.name} className="card flex flex-col gap-3 hover:border-brand-orange/40 transition-all duration-300">
              <div className="flex items-start justify-between">
                <h3 className="font-bold text-lg">{c.name}</h3>
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${tagColors[c.tag]}`}>{c.tag}</span>
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-400">
                <span>🕐 {c.time}</span>
                <span>👤 {c.trainer}</span>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-brand-gray">
                <span className="text-xs text-gray-500">{c.spots} spots left</span>
                <button className="text-brand-orange text-sm font-semibold hover:underline">Book →</button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a href="/register" className="btn-outline">
            Join to Book Classes
          </a>
        </div>
      </div>
    </section>
  );
}
