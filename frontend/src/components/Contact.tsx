import { useState } from 'react';
import toast from 'react-hot-toast';
import api from '../services/api';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/contact', form);
      toast.success('Message sent! We\'ll get back to you within 24 hours.');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      toast.error('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 px-4 bg-brand-charcoal">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Info */}
          <div>
            <p className="text-brand-orange font-semibold text-sm uppercase tracking-widest mb-3">Contact Us</p>
            <h2 className="section-title mb-6">Ready to <span className="text-brand-orange">get started?</span></h2>
            <p className="text-gray-400 text-lg mb-10 leading-relaxed">
              Have questions about memberships, classes, or anything else? Drop us a message and we'll reply within 24 hours.
            </p>

            <div className="space-y-6">
              {[
                { icon: '📍', title: 'Our Locations', lines: ['Andheri West: Link Road, Near DN Nagar Metro', 'Bandra: SV Road, Opposite Bandra Station'] },
                { icon: '📞', title: 'Call Us', lines: ['+91 98765 43210', 'Mon–Sat, 6 AM – 10 PM'] },
                { icon: '✉️', title: 'Email Us', lines: ['hello@9to5gym.in', 'We reply within 24 hours'] },
              ].map((item) => (
                <div key={item.title} className="flex gap-4">
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <div className="font-semibold mb-1">{item.title}</div>
                    {item.lines.map((l) => <p key={l} className="text-gray-400 text-sm">{l}</p>)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="card space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Name</label>
                <input
                  className="input"
                  type="text"
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Email</label>
                <input
                  className="input"
                  type="email"
                  placeholder="you@email.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Subject</label>
              <input
                className="input"
                type="text"
                placeholder="Membership enquiry"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Message</label>
              <textarea
                className="input min-h-[130px] resize-y"
                placeholder="Tell us more..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                required
              />
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed">
              {loading ? 'Sending...' : 'Send Message →'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
