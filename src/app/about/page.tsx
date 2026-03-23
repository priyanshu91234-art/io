export const metadata = {
  title: 'About THF — The Hazelnut Factory',
  description: 'Discover the story behind The Hazelnut Factory — Lucknow\'s fastest growing artisanal sweets and bakery brand.',
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <div style={{ background: '#3D2B1F', padding: 'clamp(4rem, 8vw, 7rem) 1.5rem', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(201,168,76,0.12) 0%, transparent 70%)' }} />
        <p style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', color: '#C9A84C', fontSize: '1.1rem', letterSpacing: '0.15em', marginBottom: '0.8rem', position: 'relative' }}>
          Est. 2019, Lucknow
        </p>
        <h1 style={{ fontFamily: 'Cinzel, serif', fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: '#FAF6EE', letterSpacing: '0.1em', position: 'relative' }}>
          ABOUT THF
        </h1>
        <div className="gold-divider" style={{ marginTop: '1.2rem' }} />
      </div>

      {/* Our Story */}
      <section style={{ maxWidth: '900px', margin: '0 auto', padding: 'clamp(3rem, 6vw, 6rem) 1.5rem' }}>
        <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>OUR STORY</h2>
        <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.15rem', color: '#3D2B1F', lineHeight: 1.9, marginBottom: '1.5rem' }}>
          The Hazelnut Factory is a one-stop food dreamland for all. Mouthwatering desserts, innovative and flavoursome sweets, specialty coffee, delectable food menu, eye-catching packaging and exhilarating European interiors create a unique experience for anybody who enters our doors.
        </p>
        <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.15rem', color: '#3D2B1F', lineHeight: 1.9, marginBottom: '1.5rem' }}>
          Opened in 2019 in the city of Nawabs, THF is loved by all age groups. We follow best global practices in manufacturing our products and deal with state of the art production equipment and techniques.
        </p>
        <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.15rem', color: '#3D2B1F', lineHeight: 1.9 }}>
          THF is the fastest growing F&B brand in Uttar Pradesh today, waiting to open its arms in various parts of the country.
        </p>
      </section>

      {/* Behind the Scenes */}
      <section style={{ background: '#F5EFE4', padding: 'clamp(3rem, 6vw, 6rem) 1.5rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '4rem', alignItems: 'center' }}>
          <div>
            <img
              src="https://cdn.shopify.com/s/files/1/0780/1759/3645/files/factory_copy.png?v=1688543067"
              alt="THF Kitchen"
              style={{ width: '100%', boxShadow: '0 20px 50px rgba(61,43,31,0.2)' }}
            />
          </div>
          <div>
            <p style={{ fontFamily: 'Cinzel, serif', fontSize: '0.7rem', letterSpacing: '0.2em', color: '#C9A84C', marginBottom: '1rem' }}>WHERE THE MAGIC HAPPENS</p>
            <h2 style={{ fontFamily: 'Cinzel, serif', fontSize: 'clamp(1.3rem, 2.5vw, 2rem)', color: '#3D2B1F', marginBottom: '1.2rem', letterSpacing: '0.06em' }}>
              BEHIND THE SCENES
            </h2>
            <div className="gold-divider" style={{ margin: '0 0 1.5rem 0' }} />
            <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.1rem', color: '#6B4A36', lineHeight: 1.9, marginBottom: '1rem' }}>
              Welcome to the biggest bakery kitchen in Uttar Pradesh! At our state-of-the-art facility, we combine skilled workers, state-of-the-art machinery, and finely sourced ingredients to craft delectable sweets and baked goods.
            </p>
            <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.1rem', color: '#6B4A36', lineHeight: 1.9 }}>
              Our kitchen is staffed with highly skilled artisans who are passionate about their craft. Whether it's artisanal breads, fusion mithai, namkeens, or savoury items, our team ensures that each item is meticulously crafted to perfection.
            </p>
          </div>
        </div>
      </section>

      {/* Team */}
      <section style={{ padding: 'clamp(3rem, 6vw, 6rem) 1.5rem', background: '#FAF6EE', textAlign: 'center' }}>
        <h2 className="section-title">MEET OUR TEAM</h2>
        <div className="gold-divider" />
        <p className="section-subtitle">The visionaries behind The Hazelnut Factory</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '3rem', maxWidth: '900px', margin: '0 auto' }}>
          {[
            {
              name: 'Ankit Sahni',
              role: 'Founder, THF',
              image: 'https://cdn.shopify.com/s/files/1/0780/1759/3645/files/Ankit_bhaiya_500x700_4d78bfd1-5382-4b21-96d4-ef98cea7a9d9.png?v=1688639858',
              bio: 'Our founder, Mr. Ankit Sahni, has always been captivated by the idea of opening a cafe that combines the best of coffee, bakery products, and sweets under one roof. He dedicated an entire year to meticulously crafting the concept before finally unveiling the first THF store in 2019.',
            },
            {
              name: 'Badal Sahni',
              role: 'Director, THF',
              image: 'https://cdn.shopify.com/s/files/1/0780/1759/3645/files/Badal_bhaiya_500x700_3239a2f9-bd48-40a6-bf95-aa7a72b847a5.png?v=1689335830',
              bio: 'With a passion for culinary excellence and a knack for innovation, Badal commenced his journey with THF in 2019. His true talent lies in his ability to work with a diverse range of ingredients and transform them into extraordinary creations.',
            },
          ].map((person) => (
            <div key={person.name} style={{ textAlign: 'center' }}>
              <div style={{ position: 'relative', display: 'inline-block', marginBottom: '1.5rem' }}>
                <img
                  src={person.image}
                  alt={person.name}
                  style={{ width: '260px', height: '340px', objectFit: 'cover', boxShadow: '0 20px 50px rgba(61,43,31,0.2)' }}
                />
                <div style={{ position: 'absolute', bottom: '-10px', left: '50%', transform: 'translateX(-50%)', width: '60px', height: '3px', background: '#C9A84C' }} />
              </div>
              <h3 style={{ fontFamily: 'Cinzel, serif', fontSize: '1.1rem', color: '#3D2B1F', letterSpacing: '0.08em', marginBottom: '0.3rem', marginTop: '1rem' }}>
                {person.name}
              </h3>
              <p style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', color: '#C9A84C', fontSize: '1rem', marginBottom: '1rem' }}>
                {person.role}
              </p>
              <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1rem', color: '#6B4A36', lineHeight: 1.8 }}>
                {person.bio}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section style={{ background: '#3D2B1F', padding: 'clamp(3rem, 5vw, 5rem) 1.5rem', textAlign: 'center' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '2rem', maxWidth: '900px', margin: '0 auto' }}>
          {[
            { num: '2019', label: 'Founded' },
            { num: '70+', label: 'Varieties of Sweets & Baklava' },
            { num: '150K+', label: 'Monthly Guests' },
            { num: '50x', label: 'Revenue Growth in 3 Years' },
          ].map((stat) => (
            <div key={stat.label}>
              <p style={{ fontFamily: 'Cinzel, serif', fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#C9A84C', marginBottom: '0.5rem' }}>
                {stat.num}
              </p>
              <p style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', color: '#E8D5A3', fontSize: '1rem' }}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
