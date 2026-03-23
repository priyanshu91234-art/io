import Link from 'next/link';
import NewsletterForm from './NewsletterForm';

export default function Footer() {
  return (
    <footer style={{ background: '#1A1A1A', color: '#E8D5A3' }}>
      {/* Newsletter */}
      <div style={{ background: '#3D2B1F', padding: '3rem 1.5rem', textAlign: 'center' }}>
        <h3 style={{ fontFamily: 'Cinzel, serif', fontSize: '1.2rem', letterSpacing: '0.15em', marginBottom: '0.5rem', color: '#C9A84C' }}>
          JOIN THE THF FAMILY
        </h3>
        <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.05rem', color: '#E8D5A3', marginBottom: '1.5rem', fontStyle: 'italic' }}>
          Sign up for exclusive updates, new arrivals & insider-only discounts
        </p>
        <NewsletterForm />
      </div>

      {/* Main footer */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '4rem 1.5rem 2rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem' }}>
        {/* Brand */}
        <div>
          <img
            src="https://thehazelnutfactory.com/cdn/shop/files/Logo_black_815ef78d-a214-4690-ac92-23b414d41367_80x.png?v=1724660942"
            alt="The Hazelnut Factory"
            style={{ height: '45px', filter: 'invert(1) sepia(1) saturate(2) hue-rotate(5deg)', marginBottom: '1.2rem' }}
          />
          <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '0.95rem', lineHeight: '1.8', color: '#A09070' }}>
            Artisanal sweets and premium gifting, crafted with culinary expertise and cultural inspiration.
          </p>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
            {[
              { label: 'Facebook', href: 'https://m.facebook.com/thflucknowniralanagar' },
              { label: 'Instagram', href: 'https://instagram.com/thf.india' },
              { label: 'Pinterest', href: 'https://in.pinterest.com/thfindia/' },
              { label: 'YouTube', href: 'https://www.youtube.com/channel/UC_6H7VJnjCHXMZuO8Ljim2A' },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#C9A84C', fontSize: '0.7rem', fontFamily: 'Cinzel, serif', letterSpacing: '0.1em', textDecoration: 'none' }}
                title={s.label}
              >
                {s.label[0]}
              </a>
            ))}
          </div>
        </div>

        {/* Shop */}
        <div>
          <h4 style={{ fontFamily: 'Cinzel, serif', fontSize: '0.8rem', letterSpacing: '0.15em', color: '#C9A84C', marginBottom: '1.2rem' }}>SHOP</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
            {['Artisanal Sweets', 'Baklava', 'Cookies', 'Puffs & Rusk', 'Savoury & Namkeens'].map((item) => (
              <li key={item}>
                <a
                  href="https://thehazelnutfactory.com/collections"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Info */}
        <div>
          <h4 style={{ fontFamily: 'Cinzel, serif', fontSize: '0.8rem', letterSpacing: '0.15em', color: '#C9A84C', marginBottom: '1.2rem' }}>INFORMATION</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
            {['Privacy Policy', 'Refund Policy', 'Shipping Policy', 'Terms of Service'].map((item) => (
              <li key={item}>
                <a
                  href="#"
                  style={{ color: '#A09070', fontFamily: 'Cormorant Garamond, serif', fontSize: '1rem', textDecoration: 'none' }}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 style={{ fontFamily: 'Cinzel, serif', fontSize: '0.8rem', letterSpacing: '0.15em', color: '#C9A84C', marginBottom: '1.2rem' }}>CONTACT US</h4>
          <address style={{ fontStyle: 'normal', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <p style={{ color: '#A09070', fontFamily: 'Cormorant Garamond, serif', fontSize: '0.95rem', lineHeight: 1.7 }}>
              B-192, Aliganj Main Rd,<br />
              opp. Ram Krishna Math,<br />
              Nirala Nagar, Lucknow,<br />
              Uttar Pradesh 226020
            </p>
            <a href="mailto:info@thehazelnutfactory.com" style={{ color: '#C9A84C', fontFamily: 'Cormorant Garamond, serif', fontSize: '0.95rem', textDecoration: 'none' }}>
              info@thehazelnutfactory.com
            </a>
            <a href="tel:+917084400400" style={{ color: '#C9A84C', fontFamily: 'Cormorant Garamond, serif', fontSize: '0.95rem', textDecoration: 'none' }}>
              +91 70844 00400
            </a>
          </address>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid rgba(201,168,76,0.15)', padding: '1.5rem', textAlign: 'center' }}>
        <p style={{ fontFamily: 'Cinzel, serif', fontSize: '0.65rem', letterSpacing: '0.12em', color: '#6B5A40' }}>
          © {new Date().getFullYear()} HAZELNUT FACTORY FOOD PRODUCTS PRIVATE LIMITED. ALL RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  );
}
