'use client';
import Link from 'next/link';

export default function Cart() {
    const cartItems = [
        { id: 1, name: 'Elegant Blue Saree', price: 3500, qty: 1, img: 'https://images.unsplash.com/photo-1610030469915-18968f3068e1?auto=format&fit=crop&q=80&w=200' },
        { id: 2, name: 'Green Cotton Panjabi', price: 1800, qty: 1, img: 'https://images.unsplash.com/photo-1597405490028-2820d48f3b21?auto=format&fit=crop&q=80&w=200' },
    ];

    const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

    return (
        <div className="cart-page container section-padding">
            <h1 className="section-title">Shopping Cart</h1>

            <div className="cart-layout">
                <div className="cart-items">
                    {cartItems.map(item => (
                        <div key={item.id} className="cart-item glass">
                            <div className="item-img" style={{ backgroundImage: `url(${item.img})` }}></div>
                            <div className="item-info">
                                <h3>{item.name}</h3>
                                <p>BDT {item.price}</p>
                            </div>
                            <div className="item-qty">
                                <button>-</button>
                                <span>{item.qty}</span>
                                <button>+</button>
                            </div>
                            <div className="item-total">
                                <p>BDT {item.price * item.qty}</p>
                            </div>
                            <button className="remove-btn">🗑️</button>
                        </div>
                    ))}

                    <Link href="/shop" className="continue-shopping">← Continue Shopping</Link>
                </div>

                <div className="cart-summary glass">
                    <h2>Order Summary</h2>
                    <div className="summary-row">
                        <span>Subtotal</span>
                        <span>BDT {subtotal}</span>
                    </div>
                    <div className="summary-row">
                        <span>Shipping</span>
                        <span>BDT 100</span>
                    </div>
                    <div className="summary-row total">
                        <span>Total</span>
                        <span>BDT {subtotal + 100}</span>
                    </div>

                    <button className="btn-primary w-full checkout-btn">Proceed to Checkout</button>

                    <div className="payment-methods">
                        <p>Guaranteed Safe Checkout</p>
                        <div className="icons">bkash | nagad | rocket | card</div>
                    </div>
                </div>
            </div>

            <style jsx>{`
        .cart-layout {
          display: grid;
          grid-template-columns: 1.5fr 1fr;
          gap: 40px;
          margin-top: 40px;
        }
        .cart-item {
          display: flex;
          align-items: center;
          padding: 20px;
          border-radius: 15px;
          gap: 20px;
          margin-bottom: 20px;
        }
        .item-img {
          width: 100px;
          height: 100px;
          background-size: cover;
          background-position: center;
          border-radius: 10px;
        }
        .item-info { flex: 2; }
        .item-info h3 { font-size: 1.1rem; margin-bottom: 5px; }
        .item-info p { color: var(--primary-blue); font-weight: 600; }
        
        .item-qty {
          display: flex;
          align-items: center;
          gap: 15px;
          background: var(--bg-soft);
          padding: 8px 15px;
          border-radius: 10px;
        }
        .item-total { font-weight: 700; flex: 1; text-align: right; }
        .remove-btn { font-size: 1.2rem; }

        .continue-shopping {
          display: inline-block;
          margin-top: 20px;
          font-weight: 500;
          color: var(--primary-blue);
        }

        .cart-summary {
          padding: 30px;
          border-radius: 20px;
          align-self: flex-start;
          position: sticky;
          top: 100px;
        }
        .cart-summary h2 { margin-bottom: 30px; }
        .summary-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 15px;
          color: var(--text-light);
        }
        .summary-row.total {
          border-top: 1px solid #e2e8f0;
          padding-top: 20px;
          margin-top: 20px;
          color: var(--text-dark);
          font-weight: 800;
          font-size: 1.2rem;
        }
        .checkout-btn { margin-top: 30px; padding: 15px; }
        
        .payment-methods {
          margin-top: 30px;
          text-align: center;
          font-size: 0.8rem;
          color: var(--text-light);
        }
        .icons { margin-top: 10px; font-weight: 700; color: var(--text-dark); }

        @media (max-width: 992px) {
          .cart-layout { grid-template-columns: 1fr; }
        }
      `}</style>
        </div>
    );
}
