'use client';
import { useState } from 'react';

export default function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setDone(true);
  };

  if (done) {
    return (
      <p style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', color: '#C9A84C', fontSize: '1rem' }}>
        Thank you for subscribing! 🎉
      </p>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{ display: 'flex', maxWidth: '440px', margin: '0 auto', gap: 0 }}
    >
      <input
        type="email"
        placeholder="Your email address"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{
          flex: 1,
          padding: '0.75rem 1rem',
          border: '1px solid rgba(201,168,76,0.4)',
          background: 'rgba(255,255,255,0.05)',
          color: '#E8D5A3',
          fontFamily: 'Cormorant Garamond, serif',
          fontSize: '1rem',
          outline: 'none',
        }}
      />
      <button
        type="submit"
        style={{
          background: '#C9A84C',
          color: '#1A1A1A',
          padding: '0.75rem 1.5rem',
          fontFamily: 'Cinzel, serif',
          fontSize: '0.65rem',
          letterSpacing: '0.15em',
          border: 'none',
          cursor: 'pointer',
          textTransform: 'uppercase',
        }}
      >
        Subscribe
      </button>
    </form>
  );
}
