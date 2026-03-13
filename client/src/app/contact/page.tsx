'use client';

export default function Contact() {
    return (
        <div className="contact-page container section-padding">
            <h1 className="section-title">Contact Us</h1>

            <div className="contact-grid">
                <div className="contact-info glass">
                    <h2>Get in Touch</h2>
                    <p>We'd love to hear from you. Whether you have a question about products, shipping, or anything else, our team is ready to answer all your questions.</p>

                    <div className="info-items">
                        <div className="info-item">
                            <span className="icon">📍</span>
                            <div>
                                <h3>Address</h3>
                                <p>Zakir Hossain Math, Zakir Hossain Road, Mohammadpur, Dhaka 1207., Dhaka, Bangladesh, 1207</p>
                            </div>
                        </div>

                        <div className="info-item">
                            <span className="icon">📞</span>
                            <div>
                                <h3>Phone</h3>
                                <p>+880 1622-822216</p>
                                <p>01622-822216</p>
                            </div>
                        </div>

                        <div className="info-item">
                            <span className="icon">📧</span>
                            <div>
                                <h3>Email</h3>
                                <p>info@chitral.com.bd</p>
                                <p>support@chitral.com.bd</p>
                            </div>
                        </div>
                    </div>
                </div>

                <form className="contact-form glass">
                    <h2>Send us a Message</h2>
                    <div className="form-group">
                        <label>Name</label>
                        <input type="text" placeholder="Your Name" />
                    </div>
                    <div className="form-group">
                        <label>Email</label>
                        <input type="email" placeholder="Your Email" />
                    </div>
                    <div className="form-group">
                        <label>Subject</label>
                        <select>
                            <option>General Inquiry</option>
                            <option>Order Support</option>
                            <option>Wholesale</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Message</label>
                        <textarea rows={5} placeholder="Your Message"></textarea>
                    </div>
                    <button className="btn-primary">Send Message</button>
                </form>
            </div>

            <style jsx>{`
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 50px;
          margin-top: 40px;
        }
        .contact-info, .contact-form {
          padding: 40px;
          border-radius: 20px;
        }
        h2 { margin-bottom: 20px; color: var(--primary-blue); }
        .info-items { margin-top: 30px; display: flex; flex-direction: column; gap: 25px; }
        .info-item { display: flex; gap: 20px; align-items: flex-start; }
        .info-item h3 { font-size: 1.1rem; margin-bottom: 5px; }
        .info-item p { font-size: 0.95rem; color: var(--text-light); }
        .icon {
          background: var(--bg-soft);
          width: 50px;
          height: 50px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          font-size: 1.2rem;
        }
        
        .form-group { margin-bottom: 20px; }
        label { display: block; margin-bottom: 8px; font-weight: 500; font-size: 0.9rem; }
        input, select, textarea {
          width: 100%;
          padding: 12px 15px;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          outline: none;
          font-family: inherit;
        }
        input:focus, textarea:focus { border-color: var(--primary-blue); }
        
        @media (max-width: 992px) {
          .contact-grid { grid-template-columns: 1fr; }
        }
      `}</style>
        </div>
    );
}
