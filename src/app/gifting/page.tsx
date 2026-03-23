export const metadata = {
  title: 'Gifting — The Hazelnut Factory',
  description: 'Premium gifting solutions for every occasion — corporate, weddings, festivals, and more.',
};

const giftBoxes = [
  { name: 'THF Relish', price: '₹4,100', image: 'https://thehazelnutfactory.com/cdn/shop/files/THF_Relish_Basket_500x620_px_533x.jpg?v=1728385573', href: 'https://thehazelnutfactory.com/products/thf-relish' },
  { name: 'THF Bounty Box', price: '₹760', image: 'https://thehazelnutfactory.com/cdn/shop/files/THF_Bounty_500x620_px_533x.jpg?v=1728385574', href: 'https://thehazelnutfactory.com/products/thf-bounty-box-16-pcs' },
  { name: 'Signature Labon Box', price: '₹2,050', image: 'https://thehazelnutfactory.com/cdn/shop/files/THF_Lebon_500x620_px_533x.jpg?v=1728387129', href: 'https://thehazelnutfactory.com/products/thf-signature-labon-1' },
  { name: 'THF Royal Treat', price: '₹3,600', image: 'https://thehazelnutfactory.com/cdn/shop/files/THF_Royal_Treat_500x620_px_533x.jpg?v=1728387129', href: 'https://thehazelnutfactory.com/products/thf-royal-treat' },
  { name: 'THF Dry Fruit Essentials', price: '₹1,700', image: 'https://thehazelnutfactory.com/cdn/shop/files/THF_DRY_FRUIT_ESSENTIALS_500x620_px_533x.jpg?v=1728387129', href: 'https://thehazelnutfactory.com/products/thf-dry-fruit-essentials-1' },
  { name: 'THF Regal', price: '₹4,000', image: 'https://thehazelnutfactory.com/cdn/shop/files/THF_Regal_500x620_px_533x.jpg?v=1728387571', href: 'https://thehazelnutfactory.com/products/thf-regal' },
];

const occasions = [
  { name: 'Corporate Gifting', icon: '🏢', desc: 'Impress clients and employees with curated premium boxes' },
  { name: 'Wedding Favours', icon: '💍', desc: 'Make your special day sweeter with artisanal treats' },
  { name: 'Diwali & Eid', icon: '🪔', desc: 'Celebrate the festive season with our special collections' },
  { name: 'Birthdays', icon: '🎂', desc: 'Delight your loved ones with personalised sweet boxes' },
  { name: 'Housewarming', icon: '🏡', desc: 'Welcome new homes with our thoughtful gift hampers' },
  { name: 'Thank You Gifts', icon: '🎁', desc: 'Express gratitude with handcrafted delights' },
];

export default function GiftingPage() {
  return (
    <>
      {/* Hero */}
      <div style={{ background: '#3D2B1F', padding: 'clamp(4rem, 8vw, 7rem) 1.5rem', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(201,168,76,0.12) 0%, transparent 70%)' }} />
        <p style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', color: '#C9A84C', fontSize: '1.1rem', letterSpacing: '0.15em', marginBottom: '0.8rem', position: 'relative' }}>
          For every occasion
        </p>
        <h1 style={{ fontFamily: 'Cinzel, serif', fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: '#FAF6EE', letterSpacing: '0.1em', position: 'relative' }}>
          PREMIUM GIFTING
        </h1>
        <div className="gold-divider" style={{ marginTop: '1.2rem' }} />
        <p style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', color: '#E8D5A3', fontSize: '1.1rem', marginTop: '1.2rem', position: 'relative' }}>
          We can pretty much gift for everything
        </p>
      </div>

      {/* Occasions */}
      <section style={{ padding: 'clamp(3rem, 6vw, 6rem) 1.5rem', background: '#FAF6EE' }}>
        <h2 className="section-title">GIFT FOR EVERY OCCASION</h2>
        <div className="gold-divider" />
        <p className="section-subtitle">From intimate celebrations to grand events, THF has you covered</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.5rem', maxWidth: '1100px', margin: '0 auto' }}>
          {occasions.map((occ) => (
            <div key={occ.name} className="occasion-card">
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{occ.icon}</div>
              <h3 style={{ fontFamily: 'Cinzel, serif', fontSize: '0.9rem', letterSpacing: '0.1em', color: '#3D2B1F', marginBottom: '0.6rem' }}>{occ.name}</h3>
              <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1rem', color: '#6B4A36', lineHeight: 1.7 }}>{occ.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Gift Boxes */}
      <section style={{ padding: 'clamp(3rem, 6vw, 6rem) 1.5rem', background: '#F5EFE4' }}>
        <h2 className="section-title">OUR GIFT BOXES</h2>
        <div className="gold-divider" />
        <p className="section-subtitle">Curated with love, wrapped in elegance</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem', maxWidth: '1100px', margin: '0 auto' }}>
          {giftBoxes.map((box) => (
            <div key={box.name} className="product-card" style={{ background: 'white' }}>
              <div style={{ position: 'relative', paddingBottom: '80%', overflow: 'hidden' }}>
                <img src={box.image} alt={box.name} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }} />
              </div>
              <div style={{ padding: '1.5rem', textAlign: 'center' }}>
                <h3 style={{ fontFamily: 'Cinzel, serif', fontSize: '0.95rem', letterSpacing: '0.08em', color: '#3D2B1F', marginBottom: '0.4rem' }}>{box.name}</h3>
                <p style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.2rem', color: '#C9A84C', fontWeight: 600, marginBottom: '1rem' }}>{box.price}</p>
                <a href={box.href} target="_blank" rel="noopener noreferrer" className="btn-gold" style={{ fontSize: '0.65rem' }}>
                  Order Now
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Corporate Banner */}
      <section style={{ background: '#3D2B1F', padding: 'clamp(3rem, 6vw, 6rem) 1.5rem', textAlign: 'center' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'Cinzel, serif', fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', color: '#FAF6EE', letterSpacing: '0.1em', marginBottom: '1rem' }}>
            CORPORATE GIFTING
          </h2>
          <div className="gold-divider" />
          <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.15rem', color: '#E8D5A3', lineHeight: 1.9, margin: '1.5rem 0 2rem', fontStyle: 'italic' }}>
            Looking for bulk orders or custom gifting solutions for your business? We specialise in corporate gifting with customised packaging and personalised messages.
          </p>
          <a href="/contact" className="btn-gold" style={{ marginRight: '1rem' }}>Enquire Now</a>
          <a href="tel:+917084400400" className="btn-outline-gold" style={{ color: '#C9A84C', borderColor: '#C9A84C' }}>
            Call Us
          </a>
        </div>
      </section>
    </>
  );
}
