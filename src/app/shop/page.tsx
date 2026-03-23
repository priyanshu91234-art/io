import { categories, bestSellers } from '@/data/products';

export const metadata = {
  title: 'Shop — The Hazelnut Factory',
  description: 'Browse our full range of artisanal sweets, baklava, cookies, and premium gift boxes.',
};

export default function ShopPage() {
  return (
    <>
      <div style={{ background: '#3D2B1F', padding: 'clamp(4rem, 8vw, 7rem) 1.5rem', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(201,168,76,0.12) 0%, transparent 70%)' }} />
        <p style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', color: '#C9A84C', fontSize: '1.1rem', letterSpacing: '0.15em', marginBottom: '0.8rem', position: 'relative' }}>
          Something for everyone
        </p>
        <h1 style={{ fontFamily: 'Cinzel, serif', fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: '#FAF6EE', letterSpacing: '0.1em', position: 'relative' }}>
          OUR SHOP
        </h1>
        <div className="gold-divider" style={{ marginTop: '1.2rem' }} />
      </div>

      {/* Categories */}
      <section style={{ padding: 'clamp(3rem, 6vw, 6rem) 1.5rem', background: '#FAF6EE' }}>
        <h2 className="section-title">SHOP BY CATEGORY</h2>
        <div className="gold-divider" />
        <p className="section-subtitle">Explore our world of handcrafted treats</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1.5rem', maxWidth: '1200px', margin: '0 auto' }}>
          {categories.map((cat) => (
            <a
              key={cat.slug}
              href={`https://thehazelnutfactory.com/collections/${cat.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: 'none' }}
            >
              <div className="product-card">
                <div style={{ position: 'relative', paddingBottom: '90%', overflow: 'hidden' }}>
                  <img src={cat.image} alt={cat.name} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(26,17,10,0.65) 0%, transparent 55%)' }} />
                  <div style={{ position: 'absolute', bottom: '1.2rem', left: '1.2rem', right: '1.2rem' }}>
                    <h3 style={{ fontFamily: 'Cinzel, serif', fontSize: '0.9rem', letterSpacing: '0.1em', color: '#FAF6EE', marginBottom: '0.3rem' }}>{cat.name}</h3>
                    <p style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', fontSize: '0.85rem', color: '#E8D5A3' }}>{cat.description}</p>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* All Products */}
      <section style={{ padding: 'clamp(2rem, 4vw, 5rem) 1.5rem', background: '#F5EFE4' }}>
        <h2 className="section-title">FEATURED PRODUCTS</h2>
        <div className="gold-divider" />
        <p className="section-subtitle">Our most-loved selections</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
          {bestSellers.map((product) => (
            <div key={product.id} className="product-card" style={{ background: 'white' }}>
              <div style={{ position: 'relative', paddingBottom: '80%', overflow: 'hidden' }}>
                <img src={product.image} alt={product.name} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }} />
                {product.badge && (
                  <span style={{ position: 'absolute', top: '1rem', left: '1rem', background: '#C9A84C', color: '#FAF6EE', fontFamily: 'Cinzel, serif', fontSize: '0.6rem', letterSpacing: '0.1em', padding: '0.3rem 0.8rem' }}>
                    {product.badge}
                  </span>
                )}
              </div>
              <div style={{ padding: '1.5rem' }}>
                <h3 style={{ fontFamily: 'Cinzel, serif', fontSize: '0.95rem', letterSpacing: '0.08em', color: '#3D2B1F', marginBottom: '0.4rem' }}>{product.name}</h3>
                <p style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.1rem', color: '#C9A84C', fontWeight: 600, marginBottom: '0.7rem' }}>{product.price}</p>
                <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '0.95rem', color: '#6B4A36', lineHeight: 1.6, marginBottom: '1.2rem' }}>{product.description}</p>
                <a href={product.href} target="_blank" rel="noopener noreferrer" className="btn-gold" style={{ fontSize: '0.65rem', display: 'block', textAlign: 'center' }}>
                  Buy Now
                </a>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <a href="https://thehazelnutfactory.com/collections" target="_blank" rel="noopener noreferrer" className="btn-outline-gold">
            View All Products
          </a>
        </div>
      </section>
    </>
  );
}
