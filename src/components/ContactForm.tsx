'use client';
import { useState } from 'react';

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '0.85rem 1rem',
  border: '1px solid rgba(201,168,76,0.3)',
  background: 'white',
  fontFamily: 'Cormorant Garamond, serif',
  fontSize: '1rem',
  color: '#3D2B1F',
  outline: 'none',
  marginBottom: '1rem',
  display: 'block',
};

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  if (sent) {
    return (
      <div style={{ background: '#F5EFE4', padding: '2rem', borderLeft: '3px solid #C9A84C', textAlign: 'center' }}>
        <p style={{ fontFamily: 'Cinzel, serif', fontSize: '1rem', color: '#3D2B1F', marginBottom: '0.5rem' }}>Thank you!</p>
        <p style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', color: '#6B4A36', fontSize: '1.1rem' }}>
          We&apos;ll get back to you within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Your Name *"
        required
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        style={inputStyle}
      />
      <input
        type="email"
        placeholder="Email Address *"
        required
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        style={inputStyle}
      />
      <input
        type="tel"
        placeholder="Phone Number"
        value={form.phone}
        onChange={(e) => setForm({ ...form, phone: e.target.value })}
        style={inputStyle}
      />
      <textarea
        placeholder="Your Message *"
        required
        rows={5}
        value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })}
        style={{ ...inputStyle, resize: 'vertical', marginBottom: '1.5rem' }}
      />
      <button type="submit" className="btn-gold" style={{ width: '100%', padding: '1rem', cursor: 'pointer' }}>
        Send Message
      </button>
    </form>
  );
}
