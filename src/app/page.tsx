import HeroSlider from '@/components/HeroSlider';
import { bestSellers, collectionCards, categories } from '@/data/products';

const marqueeItems = [
  'Artisanal Sweets', '✦', 'Baklava', '✦', 'Premium Gifting', '✦',
  'Cookies', '✦', 'Savoury Treats', '✦', 'Free Shipping Above ₹999',
  '✦', 'Artisanal Sweets', '✦', 'Baklava', '✦', 'Premium Gifting', '✦',
  'Cookies', '✦', 'Savoury Treats', '✦', 'Free Shipping Above ₹999', '✦',
];

export default function Home() {
  return (
    <>
      <HeroSlider />

      {/* Marquee */}
      <div className="marquee-wrapper">
        <div className="marquee-track">
          {marqueeItems.map((item, i) => (
            <span key={i} className="marquee-item">{item}</span>
          ))}
        </div>
      </div>

      {/* THF Delicacies Section */}
      <section style={{ padding: 'clamp(3rem, 6vw, 6rem) 1.5rem', background: '#FAF6EE', textAlign: 'center' }}>
        <p style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', color: '#C9A84C', fontSize: '1.1rem', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>
          A world of flavour awaits
        </p>
        <h2 className="section-title">THF DELICACIES</h2>
        <div className="gold-divider" />
        <p className="section-subtitle">
          Indulge in the exquisite flavours of THF delicacies, crafted with culinary expertise and cultural inspiration.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', maxWidth: '1200px', margin: '0 auto' }}>
          {categories.map((cat) => (
            <a
              key={cat.slug}
              href={`https://thehazelnutfactory.com/collections/${cat.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: 'none', display: 'block' }}
            >
              <div className="product-card" style={{ borderRadius: '2px' }}>
                <div style={{ position: 'relative', paddingBottom: '110%', overflow: 'hidden' }}>
                  <img
                    src={cat.image}
                    alt={cat.name}
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                  />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(26,17,10,0.6) 0%, transparent 60%)' }} />
                  <div style={{ position: 'absolute', bottom: '1.2rem', left: '1.2rem', right: '1.2rem' }}>
                    <h3 style={{ fontFamily: 'Cinzel, serif', fontSize: '0.9rem', letterSpacing: '0.1em', color: '#FAF6EE', marginBottom: '0.4rem' }}>{cat.name}</h3>
                    <span style={{ fontFamily: 'Cinzel, serif', fontSize: '0.6rem', letterSpacing: '0.15em', color: '#C9A84C', textTransform: 'uppercase' }}>
                      Shop Now →
                    </span>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Collections Banner */}
      <section style={{ padding: 'clamp(2rem, 4vw, 4rem) 1.5rem', background: '#F5EFE4' }}>
        <h2 className="section-title" style={{ marginBottom: '0.5rem' }}>OUR COLLECTIONS</h2>
        <div className="gold-divider" />
        <p className="section-subtitle">Helping the best with their gifting needs</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', maxWidth: '1100px', margin: '0 auto' }}>
          {collectionCards.map((col) => (
            <a key={col.name} href={col.href} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', display: 'block' }}>
              <div className="product-card" style={{ position: 'relative', overflow: 'hidden' }}>
                <div style={{ paddingBottom: '120%', position: 'relative' }}>
                  <img
                    src={col.image}
                    alt={col.name}
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                  />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(26,17,10,0.65) 0%, transparent 55%)' }} />
                  <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1.5rem', textAlign: 'center' }}>
                    <h3 style={{ fontFamily: 'Cinzel, serif', fontSize: '1rem', letterSpacing: '0.1em', color: '#FAF6EE', marginBottom: '0.8rem' }}>{col.name}</h3>
                    <span className="btn-gold" style={{ fontSize: '0.6rem', padding: '0.5rem 1.4rem' }}>BUY NOW</span>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Best Sellers */}
      <section style={{ padding: 'clamp(3rem, 6vw, 6rem) 1.5rem', background: '#FAF6EE' }}>
        <p style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', color: '#C9A84C', fontSize: '1.1rem', textAlign: 'center', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>
          From roadtrip essentials to mithai classics
        </p>
        <h2 className="section-title">BEST SELLERS AT THF</h2>
        <div className="gold-divider" />
        <p className="section-subtitle">Our best selling treats will instantly sweeten your day!</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
          {bestSellers.map((product) => (
            <div key={product.id} className="product-card" style={{ background: 'white', borderRadius: '2px', overflow: 'hidden' }}>
              <div style={{ position: 'relative', paddingBottom: '80%', overflow: 'hidden' }}>
                <img
                  src={product.image}
                  alt={product.name}
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                />
                {product.badge && (
                  <span style={{
                    position: 'absolute', top: '1rem', left: '1rem',
                    background: '#C9A84C', color: '#FAF6EE',
                    fontFamily: 'Cinzel, serif', fontSize: '0.6rem', letterSpacing: '0.1em',
                    padding: '0.3rem 0.8rem', textTransform: 'uppercase',
                  }}>
                    {product.badge}
                  </span>
                )}
              </div>
              <div style={{ padding: '1.5rem' }}>
                <h3 style={{ fontFamily: 'Cinzel, serif', fontSize: '0.95rem', letterSpacing: '0.08em', color: '#3D2B1F', marginBottom: '0.5rem' }}>
                  {product.name}
                </h3>
                <p style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.1rem', color: '#C9A84C', fontWeight: 600, marginBottom: '0.8rem' }}>
                  {product.price}
                </p>
                <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '0.95rem', color: '#6B4A36', lineHeight: 1.6, marginBottom: '1.2rem' }}>
                  {product.description}
                </p>
                <a href={product.href} target="_blank" rel="noopener noreferrer" className="btn-gold" style={{ fontSize: '0.65rem', display: 'block', textAlign: 'center' }}>
                  Shop Now
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quote / Brand Story Banner */}
      <section style={{
        background: '#3D2B1F',
        padding: 'clamp(3rem, 6vw, 5rem) 1.5rem',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(201,168,76,0.1) 0%, transparent 60%), radial-gradient(circle at 80% 50%, rgba(201,168,76,0.08) 0%, transparent 60%)' }} />
        <div style={{ position: 'relative', maxWidth: '800px', margin: '0 auto' }}>
          <p style={{ fontFamily: 'Cinzel, serif', fontSize: '0.7rem', letterSpacing: '0.3em', color: '#C9A84C', marginBottom: '1.5rem' }}>
            ✦ EST. 2019, LUCKNOW ✦
          </p>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontStyle: 'italic', fontSize: 'clamp(1.5rem, 3.5vw, 2.8rem)', color: '#FAF6EE', lineHeight: 1.4, marginBottom: '1.5rem' }}>
            "Where every bite and sip is crafted with love and meticulous attention to detail."
          </h2>
          <div className="gold-divider" />
          <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.05rem', color: '#E8D5A3', marginTop: '1.5rem', maxWidth: '600px', margin: '1.5rem auto 0' }}>
            The Hazelnut Factory is the fastest growing F&B brand in Uttar Pradesh, serving over 150,000 guests every month.
          </p>
        </div>
      </section>

      {/* Gifting for Everything */}
      <section style={{ padding: 'clamp(3rem, 5vw, 5rem) 1.5rem', background: '#F5EFE4', textAlign: 'center' }}>
        <h2 className="section-title">WE CAN GIFT FOR EVERYTHING</h2>
        <div className="gold-divider" />
        <p className="section-subtitle">Amazing gifting options for all occasions — festivals, weddings, corporate & more</p>

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem', maxWidth: '800px', margin: '0 auto 2.5rem' }}>
          {['Diwali', 'Eid', 'Weddings', 'Corporate', 'Birthdays', 'Holi', 'Christmas', 'Anniversaries'].map((occasion) => (
            <span
              key={occasion}
              style={{
                fontFamily: 'Cinzel, serif', fontSize: '0.7rem', letterSpacing: '0.12em',
                padding: '0.6rem 1.4rem', border: '1px solid rgba(201,168,76,0.4)',
                color: '#6B4A36', textTransform: 'uppercase',
              }}
            >
              {occasion}
            </span>
          ))}
        </div>
        <a href="/gifting" className="btn-gold">Explore Gifting</a>
      </section>

      {/* Instagram feed placeholder */}
      <section style={{ padding: 'clamp(3rem, 5vw, 5rem) 1.5rem', background: '#FAF6EE', textAlign: 'center' }}>
        <h2 className="section-title">#THF ON INSTAGRAM</h2>
        <div className="gold-divider" />
        <p className="section-subtitle">Follow our journey @thf.india</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '4px', maxWidth: '900px', margin: '0 auto' }}>
          {[
            'https://thehazelnutfactory.com/cdn/shop/files/1.jpg?v=1688476770',
            'https://thehazelnutfactory.com/cdn/shop/files/2.jpg?v=1688476770',
            'https://thehazelnutfactory.com/cdn/shop/files/3.jpg?v=1688476770',
            'https://thehazelnutfactory.com/cdn/shop/files/4.jpg?v=1688476770',
            'https://thehazelnutfactory.com/cdn/shop/files/5.jpg?v=1688476770',
            'https://thehazelnutfactory.com/cdn/shop/files/thf_230x230_9739b49b-2692-4f95-9d77-ac216d4c370b.png?v=1688467846',
            'https://thehazelnutfactory.com/cdn/shop/files/thf_230x230_Lemon_Taco.png?v=1688467845',
            'https://thehazelnutfactory.com/cdn/shop/files/thf_230x230_03.png?v=1688467846',
          ].map((src, i) => (
            <a
              key={i}
              href="https://instagram.com/thf.india"
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: 'block', paddingBottom: '100%', position: 'relative', overflow: 'hidden' }}
            >
              <img src={src} alt={`THF Instagram ${i + 1}`} className="insta-img" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
            </a>
          ))}
        </div>
        <a href="https://instagram.com/thf.india" target="_blank" rel="noopener noreferrer" className="btn-outline-gold" style={{ marginTop: '2rem', display: 'inline-block' }}>
          Follow Us On Instagram
        </a>
      </section>
    </>
  );
}
