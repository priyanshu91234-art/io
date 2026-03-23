'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const navLinks = [
  { label: 'Shop', href: '/shop' },
  { label: 'About THF', href: '/about' },
  { label: 'Gifting', href: '/gifting' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Top announcement bar */}
      <div className="bg-brown text-gold-light text-center py-2 px-4" style={{ background: '#3D2B1F' }}>
        <p style={{ fontFamily: 'Cinzel, serif', fontSize: '0.65rem', letterSpacing: '0.2em' }}>
          FREE SHIPPING ON ORDERS ABOVE ₹999 &nbsp;·&nbsp; USE CODE <strong>CODESALE20</strong> FOR 20% OFF YOUR FIRST ORDER
        </p>
      </div>

      <header
        className="sticky top-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? 'rgba(250,246,238,0.97)' : '#FAF6EE',
          backdropFilter: 'blur(8px)',
          borderBottom: scrolled ? '1px solid rgba(201,168,76,0.3)' : '1px solid transparent',
          boxShadow: scrolled ? '0 2px 20px rgba(61,43,31,0.08)' : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <img
              src="https://thehazelnutfactory.com/cdn/shop/files/Logo_black_815ef78d-a214-4690-ac92-23b414d41367_80x.png?v=1724660942"
              alt="The Hazelnut Factory"
              style={{ height: '48px', width: 'auto' }}
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) =>
              link.label === 'Shop' ? (
                <div
                  key="shop"
                  className="relative"
                  onMouseEnter={() => setShopOpen(true)}
                  onMouseLeave={() => setShopOpen(false)}
                >
                  <button className="nav-link flex items-center gap-1">
                    Shop
                    <svg width="10" height="6" viewBox="0 0 10 6" fill="none" style={{ marginTop: '1px' }}>
                      <path d="M1 1l4 4 4-4" stroke="#3D2B1F" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  </button>
                  {shopOpen && (
                    <div
                      className="absolute top-full left-0 w-56 bg-white shadow-2xl border-t-2 py-3"
                      style={{ borderTopColor: '#C9A84C' }}
                    >
                      {[
                        { label: 'Baklava', href: 'https://thehazelnutfactory.com/collections/baklava' },
                        { label: 'Artisanal Sweets', href: 'https://thehazelnutfactory.com/collections/artisanal-sweet' },
                        { label: 'Gift Boxes', href: 'https://thehazelnutfactory.com/collections/thf-premium-gifting' },
                        { label: 'Cookies', href: 'https://thehazelnutfactory.com/collections/cookies' },
                        { label: 'Savoury & Namkeens', href: 'https://thehazelnutfactory.com/collections/savoury-namkeens' },
                      ].map((item) => (
                        <a
                          key={item.label}
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block px-5 py-2.5 text-sm hover:bg-amber-50 hover:text-yellow-800 transition-colors"
                          style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1rem', color: '#3D2B1F' }}
                        >
                          {item.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link key={link.href} href={link.href} className="nav-link">
                  {link.label}
                </Link>
              )
            )}
            <a
              href="https://thehazelnutfactory.com/collections"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold"
              style={{ padding: '0.5rem 1.4rem', fontSize: '0.65rem' }}
            >
              Order Now
            </a>
          </nav>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span
              className="block w-6 h-0.5 transition-all duration-300"
              style={{ background: '#3D2B1F', transform: menuOpen ? 'rotate(45deg) translate(4px,4px)' : 'none' }}
            />
            <span
              className="block w-6 h-0.5 transition-all duration-300"
              style={{ background: '#3D2B1F', opacity: menuOpen ? 0 : 1 }}
            />
            <span
              className="block w-6 h-0.5 transition-all duration-300"
              style={{ background: '#3D2B1F', transform: menuOpen ? 'rotate(-45deg) translate(4px,-4px)' : 'none' }}
            />
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden px-6 pb-6 pt-2 border-t" style={{ borderColor: 'rgba(201,168,76,0.3)', background: '#FAF6EE' }}>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block py-3 nav-link"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="https://thehazelnutfactory.com/collections"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold mt-4 block text-center"
            >
              Order Now
            </a>
          </div>
        )}
      </header>
    </>
  );
}
