'use client';
import Link from 'next/link';

export default function Home() {
  const categories = [
    { name: 'Jewelry', image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=400' },
    { name: 'Accessories', image: '/images/products/bangles3.jpg' },
    { name: 'Handicrafts', image: 'https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&q=80&w=400' },
    { name: 'Footwear', image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=400' },
  ];

  return (
    <div className="home-page">
      {/* Hero Slider Section */}
      <section className="hero-slider">
        <div className="hero-slide" style={{ backgroundImage: "url('/images/hero-reference.png')" }}>
          <div className="slider-controls">
            <button className="slider-btn prev">←</button>
            <button className="slider-btn next">→</button>
          </div>
          <div className="slider-dots">
            <span className="dot active"></span>
            <span className="dot"></span>
            <span className="dot"></span>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="section-padding">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Shop by Category</h2>
            <Link href="/categories" className="btn-view-all">
              View All <span>↗</span>
            </Link>
          </div>

          <div className="category-scroll-container">
            <div className="category-grid">
              {categories.map((cat) => (
                <Link href={`/category/${cat.name.toLowerCase()}`} key={cat.name} className="category-item">
                  <div className="cat-circle shadow-sm">
                    <div className="cat-img" style={{ backgroundImage: `url(${cat.image})` }}></div>
                  </div>
                  <span className="cat-name">{cat.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Banner / Call to Action */}
      <section className="promo-section container">
        <div className="promo-banner glass">
          <div className="promo-text">
            <h3>Summer Collection 2026</h3>
            <p>Experience the heritage and craftsmanship of Chitral-চিত্রাল.</p>
            <Link href="/shop" className="btn-primary">Shop Collection</Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding testimonials-section">
        <div className="container">
          <h2 className="section-title mb-40">Testimonials</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="quote-icon">“</div>
              <div className="stars">★★★★★</div>
              <p className="testimonial-text bn">কাঁচের চুড়ির দোকানে এসে মন চোখ দুইই ভরে গেল। চুড়ি গুলো খুবই সুন্দর</p>
              <h4 className="testimonial-author">Azmary Sultana</h4>
            </div>

            <div className="testimonial-card">
              <div className="quote-icon">“</div>
              <div className="stars">★★★★★</div>
              <p className="testimonial-text">Everything was good there, loved their interior and they have some unique collection on kacher churi. but their sales guy and a girl is too much talkative and frank. At a certain point, it felt annoyed for their bothering. thanks</p>
              <h4 className="testimonial-author">Navira Asfa Noely</h4>
            </div>

            <div className="testimonial-card">
              <div className="quote-icon">“</div>
              <div className="stars">★★★★★</div>
              <p className="testimonial-text">unader behaviour 10/10 😍 ato sundor decorative shop khub e kom ase BD te 😍 amr khub valo legese gia 💍 ro jabo insha-Allah ❤️</p>
              <h4 className="testimonial-author">Khadija Nasrin</h4>
            </div>
          </div>

          <div className="testimonial-dots">
            <span className="dot"></span>
            <span className="dot"></span>
            <span className="dot active"></span>
            <span className="dot"></span>
            <span className="dot"></span>
            <span className="dot"></span>
            <span className="dot"></span>
            <span className="dot"></span>
            <span className="dot"></span>
          </div>
        </div>
      </section>

      <div className="container">
        <hr className="section-separator" />
        <div className="footer-mini">
          <div className="text-logo mini">
            <h1 className="logo-text">চিত্রাল</h1>
            <p className="logo-tagline">তোমাকে করবে অনন্য</p>
          </div>
          <div className="work-help">
            <h3>For work and help</h3>
          </div>
        </div>
      </div>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/yournumber"
        className="whatsapp-float"
        target="_blank"
        rel="noopener noreferrer"
      >
        <span>💬</span>
      </a>

      <style jsx>{`
        .hero-slider {
          height: 600px;
          position: relative;
          overflow: hidden;
        }
        .hero-slide {
          width: 100%;
          height: 100%;
          background-size: cover;
          background-position: center;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .slider-controls {
          position: absolute;
          width: 100%;
          display: flex;
          justify-content: space-between;
          padding: 0 40px;
          top: 50%;
          transform: translateY(-50%);
        }
        .slider-btn {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background: rgba(0,0,0,0.3);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
          transition: var(--transition);
        }
        .slider-btn:hover { background: rgba(0,0,0,0.6); }

        .slider-dots {
          position: absolute;
          bottom: 30px;
          display: flex;
          gap: 12px;
        }
        .dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: rgba(255,255,255,0.4);
          cursor: pointer;
        }
        .dot.active { background: #ffbe0b; transform: scale(1.2); }

        .section-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 40px;
        }
        .section-title {
            font-size: 1.8rem;
            font-weight: 700;
            color: #1a1a1a;
            margin: 0;
            position: relative;
        }
        .btn-view-all {
            border: 1px solid #e11d48;
            color: #e11d48;
            padding: 8px 18px;
            border-radius: 4px;
            font-size: 0.85rem;
            font-weight: 600;
            transition: var(--transition);
        }
        .btn-view-all:hover {
            background: #e11d48;
            color: white;
        }

        .category-scroll-container {
            overflow-x: auto;
            padding: 10px 0;
            scrollbar-width: none;
        }
        .category-scroll-container::-webkit-scrollbar { display: none; }

        .category-grid {
          display: flex;
          gap: 30px;
          min-width: max-content;
        }
        .category-item {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 15px;
            width: 160px;
        }
        .cat-circle {
            width: 160px;
            height: 160px;
            border-radius: 50%;
            overflow: hidden;
            border: 2px solid transparent;
            transition: var(--transition);
        }
        .category-item:hover .cat-circle {
            border-color: #e11d48;
            transform: translateY(-5px);
        }
        .cat-img {
          width: 100%;
          height: 100%;
          background-size: cover;
          background-position: center;
        }
        .cat-name {
          font-weight: 600;
          font-size: 0.95rem;
          color: #1a1a1a;
        }

        .promo-section {
            margin: 40px auto 80px;
        }
        .promo-banner {
            height: 350px;
            border-radius: 20px;
            background: linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.2)), url('https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=1500');
            background-size: cover;
            background-position: center;
            display: flex;
            align-items: center;
            padding: 0 60px;
            color: white;
        }
        .promo-text h3 { color: white; font-size: 2.5rem; margin-bottom: 15px; }
        .promo-text p { font-size: 1.1rem; margin-bottom: 25px; max-width: 500px; opacity: 0.9; }

        @media (max-width: 768px) {
            .hero-slider { height: 400px; }
            .promo-banner { height: 300px; padding: 0 30px; }
            .promo-text h3 { font-size: 1.8rem; }
            .cat-circle { width: 120px; height: 120px; }
            .category-item { width: 120px; }
        }

        .mb-40 { margin-bottom: 40px; }
        
        .testimonials-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .testimonial-card {
          background: var(--bg-soft);
          padding: 40px 30px;
          border-radius: 12px;
          position: relative;
          display: flex;
          flex-direction: column;
          min-height: 280px;
        }

        .quote-icon {
          font-family: 'Hind Siliguri', serif;
          font-size: 80px;
          line-height: 1;
          color: #1a1a1a;
          margin-bottom: 0px;
          height: 50px;
          margin-top: -20px;
        }

        .stars {
          color: #ffc107;
          font-size: 1rem;
          margin-bottom: 15px;
        }

        .testimonial-text {
          font-size: 0.95rem;
          color: #333;
          line-height: 1.5;
          margin-bottom: 20px;
          flex-grow: 1;
        }

        .testimonial-text.bn {
           font-family: 'Hind Siliguri', sans-serif;
           font-size: 1.1rem;
        }

        .testimonial-author {
          font-size: 1rem;
          font-weight: 700;
          color: #1a1a1a;
        }

        .testimonial-dots {
          display: flex;
          justify-content: center;
          gap: 10px;
          margin-top: 40px;
        }

        .testimonial-dots .dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #e5e7eb;
          cursor: pointer;
        }

        .testimonial-dots .dot.active {
          background: #ffc107;
          transform: scale(1.2);
        }

        .section-separator {
          border: none;
          border-top: 1px solid #e5e7eb;
          margin: 40px 0;
        }

        .footer-mini {
          display: flex;
          flex-direction: column;
          gap: 30px;
          padding-bottom: 60px;
        }

        .text-logo {
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .text-logo.mini {
          align-items: flex-start;
        }
        .logo-text {
          font-family: 'Hind Siliguri', sans-serif;
          font-size: 2.2rem;
          line-height: 1;
          color: #1a1a1a;
          margin: 0;
          font-weight: 700;
          letter-spacing: -1px;
        }
        .text-logo.mini .logo-text {
          font-size: 1.8rem;
        }
        .logo-tagline {
          font-family: 'Hind Siliguri', sans-serif;
          font-size: 0.8rem;
          color: #525252;
          margin: 0;
          font-weight: 400;
          margin-top: -2px;
        }

        .work-help h3 {
          font-size: 1.2rem;
          color: #1a1a1a;
          font-weight: 700;
        }

        @media (max-width: 992px) {
          .testimonials-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        @media (max-width: 640px) {
          .testimonials-grid {
            grid-template-columns: 1fr;
          }
        }

      `}</style>
    </div>
  );
}
