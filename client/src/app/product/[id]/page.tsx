'use client';
import { useState } from 'react';

export default function ProductDetails() {
    const [quantity, setQuantity] = useState(1);
    const [activeImg, setActiveImg] = useState('https://images.unsplash.com/photo-1610030469915-18968f3068e1?auto=format&fit=crop&q=80&w=600');

    const images = [
        'https://images.unsplash.com/photo-1610030469915-18968f3068e1?auto=format&fit=crop&q=80&w=600',
        'https://images.unsplash.com/photo-1597405490028-2820d48f3b21?auto=format&fit=crop&q=80&w=600',
        'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=600',
    ];

    return (
        <div className="product-page container section-padding">
            <div className="product-layout">
                {/* Gallery */}
                <div className="gallery">
                    <div className="main-img glass" style={{ backgroundImage: `url(${activeImg})` }}></div>
                    <div className="thumbnails">
                        {images.map((img, i) => (
                            <div
                                key={i}
                                className={`thumb glass ${img === activeImg ? 'active' : ''}`}
                                style={{ backgroundImage: `url(${img})` }}
                                onClick={() => setActiveImg(img)}
                            ></div>
                        ))}
                    </div>
                </div>

                {/* Info */}
                <div className="info">
                    <p className="category">Home / Saree / Elegant Blue Saree</p>
                    <h1>Elegant Blue Saree</h1>

                    <div className="rating">
                        <span className="stars">⭐⭐⭐⭐⭐</span>
                        <span className="count">(45 Customer Reviews)</span>
                    </div>

                    <h2 className="price">BDT 3,500</h2>

                    <p className="description">
                        Experience elegance like never before with our premium silk saree. Handcrafted with precision, featuring intricate zari work and a soft texture that drapes beautifully. Perfect for weddings and formal celebrations.
                    </p>

                    <div className="actions">
                        <div className="quantity-selector glass">
                            <button onClick={() => quantity > 1 && setQuantity(quantity - 1)}>-</button>
                            <span>{quantity}</span>
                            <button onClick={() => setQuantity(quantity + 1)}>+</button>
                        </div>
                        <button className="btn-primary flex-1">Add to Cart</button>
                        <button className="wish-btn glass">❤️</button>
                    </div>

                    <button className="btn-secondary w-full buy-now">Buy Now (Cash on Delivery)</button>

                    <div className="extra-info">
                        <div className="item"><span>🚚</span> Free Delivery in Dhaka</div>
                        <div className="item"><span>🔄</span> 7-Day Easy Return</div>
                        <div className="item"><span>🛡️</span> Secure Checkout</div>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="product-tabs section-padding">
                <div className="tabs-header">
                    <button className="active">Description</button>
                    <button>Reviews</button>
                    <button>Shipping & Returns</button>
                </div>
                <div className="tab-content glass">
                    <p>This saree is made from the finest Mulmul silk, known for its breathability and luxurious feel. The deep blue hue is achieved using organic dyes that stay vibrant for years.</p>
                    <ul>
                        <li>Material: Premium Silk</li>
                        <li>Length: 6.5 Meters with Blouse Piece</li>
                        <li>Work: Zari Embroidery</li>
                        <li>Care: Dry Clean Only</li>
                    </ul>
                </div>
            </div>

            <style jsx>{`
        .product-layout {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 60px;
        }
        .main-img {
          height: 500px;
          border-radius: 20px;
          background-size: cover;
          background-position: center;
          margin-bottom: 20px;
        }
        .thumbnails { display: flex; gap: 15px; }
        .thumb {
          width: 100px;
          height: 100px;
          border-radius: 12px;
          background-size: cover;
          background-position: center;
          cursor: pointer;
          opacity: 0.6;
          transition: var(--transition);
        }
        .thumb.active, .thumb:hover { opacity: 1; border: 2px solid var(--primary-blue); }

        .category { font-size: 0.85rem; color: var(--text-light); margin-bottom: 10px; }
        h1 { font-size: 2.5rem; margin-bottom: 15px; }
        .rating { margin-bottom: 20px; display: flex; align-items: center; gap: 10px; }
        .count { color: var(--text-light); font-size: 0.9rem; }
        .price { font-size: 2rem; color: var(--primary-blue); margin-bottom: 25px; }
        .description { margin-bottom: 30px; line-height: 1.8; color: var(--text-light); }

        .actions { display: flex; gap: 15px; margin-bottom: 20px; align-items: center; }
        .quantity-selector {
          display: flex;
          align-items: center;
          padding: 8px 15px;
          border-radius: 10px;
          gap: 15px;
        }
        .flex-1 { flex: 1; }
        .buy-now { margin-top: 10px; padding: 15px; font-size: 1.1rem; }
        .wish-btn { font-size: 1.2rem; padding: 12px; border-radius: 10px; }

        .extra-info {
          margin-top: 40px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .extra-info .item { display: flex; gap: 10px; font-weight: 500; font-size: 0.95rem; }

        .tabs-header { display: flex; gap: 30px; border-bottom: 1px solid #e2e8f0; margin-bottom: 20px; }
        .tabs-header button { padding: 10px 0; font-weight: 600; font-size: 1.1rem; position: relative; }
        .tabs-header button.active { color: var(--primary-blue); }
        .tabs-header button.active::after {
          content: '';
          position: absolute;
          bottom: -1px;
          left: 0;
          width: 100%;
          height: 2px;
          background: var(--primary-blue);
        }
        .tab-content { padding: 30px; border-radius: 15px; }
        .tab-content ul { margin-top: 15px; padding-left: 20px; }

        @media (max-width: 992px) {
          .product-layout { grid-template-columns: 1fr; }
          .main-img { height: 350px; }
        }
      `}</style>
        </div>
    );
}
