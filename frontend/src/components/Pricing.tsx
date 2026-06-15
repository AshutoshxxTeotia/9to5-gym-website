import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getPlans } from '../services/membership.service';
import { Plan } from '../types';

const highlightIndex = 1;

export default function Pricing() {
  const [plans, setPlans] = useState<Plan[]>([]);

  useEffect(() => {
    getPlans().catch(() => {
      setPlans([
        { id: '1', name: 'Starter', price: 999, durationDays: 30, features: ['Gym floor access', 'Locker room', '2 group classes/month'], isActive: true },
        { id: '2', name: 'Pro', price: 1999, durationDays: 30, features: ['Full gym access', 'Unlimited group classes', '1 PT session/month', 'Nutrition guide'], isActive: true },
        { id: '3', name: 'Elite', price: 3499, durationDays: 30, features: ['VIP access', 'Unlimited classes', '4 PT sessions/month', 'Diet consultation', 'Priority booking', '2 Guest passes'], isActive: true },
      ]);
    }).then((data) => { if (data) setPlans(data); });
  }, []);

  return (
    <section id="pricing" className="py-24 px-4 bg-brand-charcoal">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-brand-orange font-semibold text-sm uppercase tracking-widest mb-3">Membership</p>
          <h2 className="section-title">Simple, <span className="text-brand-orange">transparent</span> pricing</h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">No hidden fees. No lock-ins. Cancel anytime.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          {plans.map((plan, i) => (
            <div
              key={plan.id}
              className={`card flex flex-col gap-5 relative transition-all duration-300 ${
                i === highlightIndex
                  ? 'border-brand-orange ring-1 ring-brand-orange scale-105 bg-brand-gray'
                  : 'hover:border-brand-orange/40'
              }`}
            >
              {i === highlightIndex && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-brand-orange text-white text-xs font-bold px-4 py-1 rounded-full">
                  MOST POPULAR
                </div>
              )}

              <div>
                <h3 className="text-xl font-bold mb-1">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black text-brand-orange">₹{plan.price.toLocaleString()}</span>
                  <span className="text-gray-400">/month</span>
                </div>
              </div>

              <ul className="space-y-3 flex-1">
                {(plan.features as string[]).map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-gray-300">
                    <span className="text-brand-orange font-bold">✓</span>
                    {f}
                  </li>
                ))}
              </ul>

              <Link
                to="/register"
                className={`w-full text-center font-semibold py-3 rounded-lg transition-all ${
                  i === highlightIndex
                    ? 'bg-brand-orange text-white hover:bg-brand-dark'
                    : 'border border-brand-orange text-brand-orange hover:bg-brand-orange hover:text-white'
                }`}
              >
                Get Started
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
