import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../hooks/useAuth';
import { getMyMembership, getPlans, subscribe, cancelMembership } from '../services/membership.service';
import { Membership, Plan } from '../types';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [membership, setMembership] = useState<Membership | null>(null);
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getMyMembership(), getPlans()])
      .then(([m, p]) => { setMembership(m); setPlans(p); })
      .catch(() => toast.error('Failed to load data'))
      .finally(() => setLoading(false));
  }, []);

  const handleSubscribe = async (planId: string) => {
    try {
      const m = await subscribe(planId);
      setMembership(m);
      toast.success('Membership activated!');
    } catch { toast.error('Failed to subscribe'); }
  };

  const handleCancel = async () => {
    if (!confirm('Cancel your membership?')) return;
    try {
      await cancelMembership();
      setMembership(null);
      toast.success('Membership cancelled');
    } catch { toast.error('Failed to cancel'); }
  };

  const handleLogout = () => { logout(); navigate('/'); };

  const daysLeft = membership ? Math.max(0, Math.ceil((new Date(membership.endDate).getTime() - Date.now()) / 86400000)) : 0;

  return (
    <div className="min-h-screen bg-brand-black">
      {/* Top bar */}
      <header className="bg-brand-charcoal border-b border-brand-gray px-4 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center gap-1">
            <span className="text-xl font-black text-brand-orange">9TO5</span>
            <span className="text-xl font-black text-white">GYM</span>
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-400 hidden sm:block">{user?.name}</span>
            <button onClick={handleLogout} className="text-sm text-gray-400 hover:text-brand-orange transition-colors">Logout</button>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
        <div>
          <h1 className="text-2xl font-bold">Good to see you, <span className="text-brand-orange">{user?.name?.split(' ')[0]}</span> 💪</h1>
          <p className="text-gray-400 mt-1">Manage your membership and track your fitness journey.</p>
        </div>

        {loading ? (
          <div className="card text-center py-12 text-gray-500">Loading...</div>
        ) : membership && membership.status === 'ACTIVE' ? (
          <div className="card border-brand-orange/40">
            <div className="flex items-start justify-between flex-wrap gap-4">
              <div>
                <div className="inline-flex items-center gap-2 bg-green-500/10 text-green-400 text-xs font-semibold px-3 py-1 rounded-full mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                  ACTIVE MEMBERSHIP
                </div>
                <h2 className="text-2xl font-bold mb-1">{membership.plan.name} Plan</h2>
                <p className="text-gray-400">₹{membership.plan.price.toLocaleString()}/month</p>
              </div>
              <div className="text-right">
                <div className="text-4xl font-black text-brand-orange">{daysLeft}</div>
                <div className="text-gray-400 text-sm">days remaining</div>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-brand-gray flex flex-wrap gap-2">
              {(membership.plan.features as string[]).map((f) => (
                <span key={f} className="bg-brand-gray text-gray-300 text-xs px-3 py-1 rounded-full">✓ {f}</span>
              ))}
            </div>
            <div className="mt-4 flex gap-3">
              <button onClick={handleCancel} className="text-sm text-gray-500 hover:text-red-400 transition-colors">Cancel membership</button>
            </div>
          </div>
        ) : (
          <div>
            <div className="card bg-brand-charcoal border-yellow-500/30 mb-6">
              <p className="text-yellow-400 font-medium">
                {membership?.status === 'EXPIRED' ? 'Your membership has expired. Renew below.' : 'You don\'t have an active membership yet.'}
              </p>
            </div>
            <h2 className="text-xl font-bold mb-4">Choose a plan</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {plans.map((plan) => (
                <div key={plan.id} className="card hover:border-brand-orange/50 transition-all">
                  <h3 className="font-bold text-lg mb-1">{plan.name}</h3>
                  <div className="text-2xl font-black text-brand-orange mb-3">₹{plan.price.toLocaleString()}<span className="text-sm text-gray-400 font-normal">/mo</span></div>
                  <ul className="space-y-2 mb-4">
                    {(plan.features as string[]).map((f) => <li key={f} className="text-sm text-gray-400 flex gap-2"><span className="text-brand-orange">✓</span>{f}</li>)}
                  </ul>
                  <button onClick={() => handleSubscribe(plan.id)} className="btn-primary w-full justify-center text-sm py-2.5">Subscribe</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Profile card */}
        <div className="card">
          <h3 className="font-semibold mb-4">Your Profile</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <div><span className="text-gray-500">Name</span><p className="font-medium mt-0.5">{user?.name}</p></div>
            <div><span className="text-gray-500">Email</span><p className="font-medium mt-0.5">{user?.email}</p></div>
            {user?.phone && <div><span className="text-gray-500">Phone</span><p className="font-medium mt-0.5">{user.phone}</p></div>}
            <div><span className="text-gray-500">Member since</span><p className="font-medium mt-0.5">{user?.createdAt ? new Date(user.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long' }) : '—'}</p></div>
          </div>
        </div>
      </div>
    </div>
  );
}
