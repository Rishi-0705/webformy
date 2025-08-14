import React, { useState, useRef } from 'react';
import logo from '../assets/image.png';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/web-design-malaysia' },
  { name: 'Portfolio', href: '/portfolio' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = (href: string) => {
    setMenuOpen(false);
    window.location.href = href;
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#0A0F2C]/80 backdrop-blur-md shadow-lg border-b border-[#6B46FF]/20">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <a href="/" className="flex items-center gap-3 select-none">
          <img src={logo} alt="WebforMY - Malaysia Web Design" className="h-10 w-10 md:h-12 md:w-12 object-contain rounded-full bg-blue-50 p-1" />
          <span className="text-2xl md:text-3xl font-bold text-white tracking-wide">WebforMY</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
                className="text-gray-200 hover:text-[#6B46FF] font-medium transition-colors duration-300"
            >
              {link.name}
            </a>
          ))}
          <button
            onClick={() => window.location.href = '/contact'}
            className="btn-energy text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 shadow-lg"
          >
            Get Quote
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 transition-colors duration-300"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="w-6 h-6 text-white" /> : <Menu className="w-6 h-6 text-white" />}
        </button>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div className="absolute top-full left-0 w-full bg-[#0A0F2C]/95 shadow-lg border-t border-[#6B46FF]/20 md:hidden">
            <div className="py-4">
              {navLinks.map(link => (
                <button
                  key={link.href}
                  onClick={() => handleLinkClick(link.href)}
                  className="block w-full text-left px-6 py-3 text-white hover:text-[#6B46FF] hover:bg-white/5 font-medium transition-colors duration-300"
                >
                  {link.name}
                </button>
              ))}
              <div className="px-6 py-3">
                <button
                  onClick={() => handleLinkClick('/contact')}
                  className="w-full btn-energy text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 shadow-lg"
                >
                  Get Quote
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;