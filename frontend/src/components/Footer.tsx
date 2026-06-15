import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-brand-black border-t border-brand-gray py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          <div>
            <div className="flex items-center gap-1 mb-4">
              <span className="text-2xl font-black text-brand-orange">9TO5</span>
              <span className="text-2xl font-black text-white">GYM</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Mumbai's premium fitness destination. Building stronger bodies and minds, one rep at a time.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              {['Home', 'Plans', 'Classes', 'Contact'].map((l) => (
                <li key={l}><a href={l === 'Home' ? '/' : `/#${l.toLowerCase()}`} className="hover:text-brand-orange transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm">Account</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              {[{ label: 'Login', href: '/login' }, { label: 'Register', href: '/register' }, { label: 'Dashboard', href: '/dashboard' }].map((l) => (
                <li key={l.label}><Link to={l.href} className="hover:text-brand-orange transition-colors">{l.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm">Follow Us</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              {['Instagram', 'YouTube', 'Facebook'].map((s) => (
                <li key={s}><span className="hover:text-brand-orange transition-colors cursor-pointer">{s}</span></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-brand-gray pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-600">
          <span>© 2026 9to5 Gym. All rights reserved.</span>
          <span>Built with ❤️ in Mumbai</span>
        </div>
      </div>
    </footer>
  );
}
