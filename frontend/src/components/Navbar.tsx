import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function Navbar() {
  const { isLoggedIn, isAdmin, logout } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = () => { logout(); navigate('/'); };

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Plans', href: '/#pricing' },
    { label: 'Classes', href: '/#classes' },
    { label: 'Contact', href: '/#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-brand-black/95 backdrop-blur-md shadow-lg shadow-black/50' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <span className="text-2xl font-black text-brand-orange">9TO5</span>
          <span className="text-2xl font-black text-white">GYM</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <a key={l.label} href={l.href} className="text-gray-300 hover:text-brand-orange transition-colors font-medium text-sm">
              {l.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          {isLoggedIn ? (
            <>
              <Link to={isAdmin ? '/admin' : '/dashboard'} className="text-gray-300 hover:text-brand-orange text-sm font-medium transition-colors">
                Dashboard
              </Link>
              <button onClick={handleLogout} className="btn-outline text-sm py-2 px-4">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-gray-300 hover:text-white text-sm font-medium transition-colors">
                Login
              </Link>
              <Link to="/register" className="btn-primary text-sm py-2 px-5">
                Join Now
              </Link>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-white p-2">
          <div className="space-y-1.5">
            <span className={`block w-6 h-0.5 bg-white transition-transform ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-6 h-0.5 bg-white transition-opacity ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-0.5 bg-white transition-transform ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-brand-charcoal border-t border-brand-gray px-4 py-4 space-y-4">
          {navLinks.map((l) => (
            <a key={l.label} href={l.href} onClick={() => setMenuOpen(false)} className="block text-gray-300 hover:text-brand-orange py-2 font-medium">
              {l.label}
            </a>
          ))}
          <div className="pt-2 border-t border-brand-gray flex flex-col gap-3">
            {isLoggedIn ? (
              <>
                <Link to={isAdmin ? '/admin' : '/dashboard'} className="text-gray-300 py-2">Dashboard</Link>
                <button onClick={handleLogout} className="btn-outline w-full justify-center">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-outline w-full justify-center">Login</Link>
                <Link to="/register" className="btn-primary w-full justify-center">Join Now</Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
