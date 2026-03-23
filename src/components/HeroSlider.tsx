'use client';
import { useState, useEffect } from 'react';

const slides = [
  {
    image: 'https://thehazelnutfactory.com/cdn/shop/files/THF_Web_site_banner_1880_x720__jpg.jpg?v=1774264333',
    title: 'Artisanal Sweets',
    subtitle: 'Crafted with Love & Tradition',
    cta: 'Explore Collection',
    href: 'https://thehazelnutfactory.com/collections/artisanal-sweet',
  },
  {
    image: 'https://thehazelnutfactory.com/cdn/shop/files/THF_Slide_1st_jpg_0ea2554c-3812-4cec-89d6-7ade19ca6844.jpg?v=1773665624',
    title: 'Premium Gifting',
    subtitle: 'For Every Occasion, Every Season',
    cta: 'Shop Gift Boxes',
    href: 'https://thehazelnutfactory.com/collections/thf-premium-gifting',
  },
  {
    image: 'https://thehazelnutfactory.com/cdn/shop/files/thf_banner_jpg.jpg?v=1773664406',
    title: 'Signature Baklava',
    subtitle: 'A Symphony of Flavours',
    cta: 'Shop Baklava',
    href: 'https://thehazelnutfactory.com/collections/baklava',
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 5000);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[current];

  return (
    <section style={{ position: 'relative', width: '100%', height: 'clamp(400px, 70vh, 720px)', overflow: 'hidden' }}>
      {slides.map((s, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            inset: 0,
            transition: 'opacity 1s ease',
            opacity: i === current ? 1 : 0,
          }}
        >
          <img
            src={s.image}
            alt={s.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to right, rgba(26,17,10,0.7) 0%, rgba(0,0,0,0.2) 60%, transparent 100%)',
            }}
          />
        </div>
      ))}

      {/* Text */}
      <div
        key={current}
        style={{
          position: 'absolute',
          top: '50%',
          left: '8%',
          transform: 'translateY(-50%)',
          animation: 'slideUp 0.7s ease-out forwards',
        }}
      >
        <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1rem', letterSpacing: '0.3em', color: '#C9A84C', textTransform: 'uppercase', marginBottom: '0.8rem' }}>
          The Hazelnut Factory
        </p>
        <h1
          style={{
            fontFamily: 'Cinzel, serif',
            fontSize: 'clamp(2rem, 5vw, 4rem)',
            color: '#FAF6EE',
            lineHeight: 1.1,
            maxWidth: '560px',
            marginBottom: '1rem',
          }}
        >
          {slide.title}
        </h1>
        <p style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', fontSize: '1.3rem', color: '#E8D5A3', marginBottom: '2rem' }}>
          {slide.subtitle}
        </p>
        <a
          href={slide.href}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold"
        >
          {slide.cta}
        </a>
      </div>

      {/* Dots */}
      <div style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '0.5rem' }}>
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            style={{
              width: i === current ? '2rem' : '0.5rem',
              height: '0.5rem',
              background: i === current ? '#C9A84C' : 'rgba(255,255,255,0.5)',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              borderRadius: '999px',
            }}
          />
        ))}
      </div>
    </section>
  );
}
