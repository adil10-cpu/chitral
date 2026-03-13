'use client';
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-section">
          <h3 className="footer-logo">Chitral-<span>চিত্রাল</span></h3>
          <p className="tagline">তোমাকে করবে অনন্য</p>
          <p className="description">
            Your destination for premium products that define your style.
          </p>
        </div>

        <div className="footer-section">
          <h4>Customer Service</h4>
          <ul>
            <li><a href="/tracking">Order Tracking</a></li>
            <li><a href="/returns">Return Policy</a></li>
            <li><a href="/delivery">Delivery Info</a></li>
            <li><a href="/faq">FAQ</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Privacy & Legal</h4>
          <ul>
            <li><a href="/privacy">Privacy Policy</a></li>
            <li><a href="/terms">Terms & Conditions</a></li>
            <li><a href="/about">About Us</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact Us</h4>
          <p>📍 Zakir Hossain Math, Mohammadpur, Dhaka 1207</p>
          <p>📞 +880 1622-822216</p>
          <p>📧 info@chitral.com.bd</p>
          <div className="social-icons">
            <a href="https://facebook.com/chitral2024">FB</a>
            <a href="https://instagram.com/chitral_official24">IG</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Chitral-চিত্রাল. All Rights Reserved.</p>
        </div>
      </div>

      <style jsx>{`
        .footer {
          background-color: var(--bg-soft);
          border-top: 1px solid #e2e8f0;
          padding-top: 60px;
        }
        .footer-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 40px;
          padding-bottom: 40px;
        }
        .footer-logo {
          font-size: 1.5rem;
          margin-bottom: 10px;
        }
        .footer-logo span { color: var(--secondary-green); }
        .tagline {
          font-style: italic;
          color: var(--secondary-green);
          margin-bottom: 15px;
          font-weight: 500;
        }
        .description {
          font-size: 0.9rem;
          color: var(--text-light);
        }
        h4 {
          margin-bottom: 20px;
          font-size: 1.1rem;
        }
        ul {
          list-style: none;
        }
        ul li {
          margin-bottom: 10px;
        }
        ul li a {
          font-size: 0.9rem;
          color: var(--text-light);
        }
        ul li a:hover { color: var(--primary-blue); }
        .social-icons {
          display: flex;
          gap: 15px;
          margin-top: 20px;
        }
        .social-icons a {
          background: var(--primary-blue);
          color: white;
          width: 35px;
          height: 35px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          font-size: 0.8rem;
          font-weight: 700;
        }
        .footer-bottom {
          border-top: 1px solid #e2e8f0;
          padding: 20px 0;
          text-align: center;
          font-size: 0.85rem;
          color: var(--text-light);
        }
      `}</style>
    </footer>
  );
}
