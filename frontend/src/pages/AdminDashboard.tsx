import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../hooks/useAuth';
import api from '../services/api';

interface Stats { totalMembers: number; activeMembers: number; totalMessages: number; recentMembers: unknown[] }
interface Member { id: string; name: string; email: string; phone?: string; createdAt: string; membership?: { status: string; plan: { name: string } } }

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState<Stats | null>(null);
  const [members, setMembers] = useState<Member[]>([]);
  const [tab, setTab] = useState<'overview' | 'members'>('overview');

  useEffect(() => {
    api.get('/admin/stats').then((r) => setStats(r.data.data)).catch(() => toast.error('Failed to load stats'));
    api.get('/admin/members').then((r) => setMembers(r.data.data.members)).catch(() => toast.error('Failed to load members'));
  }, []);

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <div className="min-h-screen bg-brand-black">
      <header className="bg-brand-charcoal border-b border-brand-gray px-4 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center gap-1">
            <span className="text-xl font-black text-brand-orange">9TO5</span>
            <span className="text-xl font-black text-white">GYM</span>
            <span className="ml-2 text-xs bg-brand-orange/20 text-brand-orange px-2 py-0.5 rounded font-semibold">ADMIN</span>
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-400 hidden sm:block">{user?.name}</span>
            <button onClick={handleLogout} className="text-sm text-gray-400 hover:text-brand-orange">Logout</button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>

        {/* Tab nav */}
        <div className="flex gap-2 mb-8 border-b border-brand-gray pb-2">
          {(['overview', 'members'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-2 text-sm font-medium rounded-t capitalize transition-colors ${tab === t ? 'text-brand-orange border-b-2 border-brand-orange' : 'text-gray-400 hover:text-white'}`}
            >
              {t}
            </button>
          ))}
        </div>

        {tab === 'overview' && stats && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { label: 'Total Members', value: stats.totalMembers, icon: '👥' },
                { label: 'Active Memberships', value: stats.activeMembers, icon: '✅' },
                { label: 'Contact Messages', value: stats.totalMessages, icon: '✉️' },
              ].map((s) => (
                <div key={s.label} className="card text-center">
                  <div className="text-3xl mb-2">{s.icon}</div>
                  <div className="text-3xl font-black text-brand-orange">{s.value}</div>
                  <div className="text-gray-400 text-sm mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'members' && (
          <div className="card overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 border-b border-brand-gray">
                  <th className="pb-3 pr-4 font-medium">Name</th>
                  <th className="pb-3 pr-4 font-medium">Email</th>
                  <th className="pb-3 pr-4 font-medium">Plan</th>
                  <th className="pb-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-gray">
                {members.map((m) => (
                  <tr key={m.id} className="hover:bg-brand-gray/30">
                    <td className="py-3 pr-4 font-medium">{m.name}</td>
                    <td className="py-3 pr-4 text-gray-400">{m.email}</td>
                    <td className="py-3 pr-4 text-gray-400">{m.membership?.plan.name || '—'}</td>
                    <td className="py-3">
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                        m.membership?.status === 'ACTIVE' ? 'bg-green-500/20 text-green-400' :
                        m.membership?.status === 'EXPIRED' ? 'bg-red-500/20 text-red-400' :
                        'bg-gray-500/20 text-gray-400'
                      }`}>
                        {m.membership?.status || 'None'}
                      </span>
                    </td>
                  </tr>
                ))}
                {members.length === 0 && (
                  <tr><td colSpan={4} className="py-8 text-center text-gray-500">No members yet</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
