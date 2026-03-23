import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact — The Hazelnut Factory',
  description: 'Get in touch with The Hazelnut Factory for orders, gifting enquiries, and more.',
};

const contactDetails = [
  { label: 'ADDRESS', content: 'B-192, Aliganj Main Rd, opp. Ram Krishna Math, Nirala Nagar, Lucknow, Uttar Pradesh 226020' },
  { label: 'EMAIL', content: 'info@thehazelnutfactory.com', href: 'mailto:info@thehazelnutfactory.com' },
  { label: 'PHONE', content: '+91 70844 00400', href: 'tel:+917084400400' },
  { label: 'INSTAGRAM', content: '@thf.india', href: 'https://instagram.com/thf.india' },
];

const socials = [
  { label: 'Facebook', href: 'https://m.facebook.com/thflucknowniralanagar' },
  { label: 'Instagram', href: 'https://instagram.com/thf.india' },
  { label: 'Pinterest', href: 'https://in.pinterest.com/thfindia/' },
  { label: 'YouTube', href: 'https://www.youtube.com/channel/UC_6H7VJnjCHXMZuO8Ljim2A' },
];

export default function ContactPage() {
  return (
    <>
      <div style={{ background: '#3D2B1F', padding: 'clamp(4rem, 8vw, 7rem) 1.5rem', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(201,168,76,0.12) 0%, transparent 70%)' }} />
        <p style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', color: '#C9A84C', fontSize: '1.1rem', letterSpacing: '0.15em', marginBottom: '0.8rem', position: 'relative' }}>
          We&apos;d love to hear from you
        </p>
        <h1 style={{ fontFamily: 'Cinzel, serif', fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: '#FAF6EE', letterSpacing: '0.1em', position: 'relative' }}>
          CONTACT US
        </h1>
        <div className="gold-divider" style={{ marginTop: '1.2rem' }} />
      </div>

      <section style={{ padding: 'clamp(3rem, 6vw, 6rem) 1.5rem', background: '#FAF6EE' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '4rem' }}>
          <div>
            <h2 style={{ fontFamily: 'Cinzel, serif', fontSize: '1.3rem', letterSpacing: '0.1em', color: '#3D2B1F', marginBottom: '2rem' }}>
              GET IN TOUCH
            </h2>
            {contactDetails.map((item) => (
              <div key={item.label} style={{ marginBottom: '1.8rem', display: 'flex', gap: '1rem' }}>
                <div style={{ width: '3px', background: '#C9A84C', flexShrink: 0 }} />
                <div>
                  <p style={{ fontFamily: 'Cinzel, serif', fontSize: '0.65rem', letterSpacing: '0.2em', color: '#C9A84C', marginBottom: '0.3rem' }}>
                    {item.label}
                  </p>
                  {item.href ? (
                    <a href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                      style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.05rem', color: '#3D2B1F', textDecoration: 'none' }}>
                      {item.content}
                    </a>
                  ) : (
                    <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.05rem', color: '#3D2B1F', lineHeight: 1.7 }}>
                      {item.content}
                    </p>
                  )}
                </div>
              </div>
            ))}
            <div style={{ marginTop: '2rem' }}>
              <p style={{ fontFamily: 'Cinzel, serif', fontSize: '0.65rem', letterSpacing: '0.2em', color: '#C9A84C', marginBottom: '0.8rem' }}>FOLLOW US</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                {socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                    className="btn-outline-gold" style={{ padding: '0.4rem 0.8rem', fontSize: '0.6rem' }}>
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div>
            <h2 style={{ fontFamily: 'Cinzel, serif', fontSize: '1.3rem', letterSpacing: '0.1em', color: '#3D2B1F', marginBottom: '2rem' }}>
              SEND A MESSAGE
            </h2>
            <ContactForm />
          </div>
        </div>
      </section>

      <div style={{ width: '100%', height: '400px' }}>
        <iframe
          src="https://maps.google.com/maps?q=B-192+Aliganj+Main+Rd+Nirala+Nagar+Lucknow&output=embed"
          width="100%" height="400"
          style={{ border: 0, display: 'block' }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="THF Location"
        />
      </div>
    </>
  );
}
