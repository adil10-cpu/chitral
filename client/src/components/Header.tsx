'use client';
import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <header className="header">
      <nav className="main-nav">
        <div className="container nav-content">
          {/* Left side: Navigation */}
          <div className="nav-group left">
            <Link href="/" className="nav-item">Home</Link>
            <div className="dropdown">
              <Link href="/categories" className="nav-item">Categories ▾</Link>
            </div>
            <div className="dropdown">
              <Link href="/shop" className="nav-item">Shop ▾</Link>
            </div>
          </div>

          {/* Center: Logo */}
          <div className="logo-container">
            <Link href="/">
              <div className="text-logo">
                <h1 className="logo-text">চিত্রাল</h1>
                <p className="logo-tagline">তোমাকে করবে অনন্য</p>
              </div>
            </Link>
          </div>

          {/* Right side: Actions */}
          <div className="nav-group right">
            <button className="icon-btn">
              <span className="icon">🔍</span>
              <span className="label">Search</span>
            </button>
            <Link href="/cart" className="icon-btn cart-btn">
              <span className="icon">🛒</span>
              <span className="badge">0</span>
              <span className="label">Cart</span>
            </Link>
            <div className="lang-selector">
              <span className="icon">🌐</span>
              <span className="label">EN</span>
            </div>
          </div>
        </div>
      </nav>

      <style jsx>{`
                .header {
                    background: var(--bg-white);
                    border-bottom: 1px solid #f0f0f0;
                    position: sticky;
                    top: 0;
                    z-index: 1000;
                }
                .main-nav {
                    height: 85px;
                    display: flex;
                    align-items: center;
                }
                .nav-content {
                    display: grid;
                    grid-template-columns: 1fr auto 1fr;
                    align-items: center;
                    width: 100%;
                }
                .nav-group {
                    display: flex;
                    gap: 30px;
                    align-items: center;
                }
                .nav-group.right {
                    justify-content: flex-end;
                }
                .nav-item {
                    font-size: 0.95rem;
                    font-weight: 500;
                    color: #1a1a1a;
                    text-transform: uppercase;
                    letter-spacing: 0.5px;
                }
                .nav-item:hover {
                    color: var(--primary-accent);
                }
                .logo-container {
                    display: flex;
                    justify-content: center;
                }
                .text-logo {
                    text-align: center;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    cursor: pointer;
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
                .logo-tagline {
                    font-family: 'Hind Siliguri', sans-serif;
                    font-size: 0.8rem;
                    color: #525252;
                    margin: 0;
                    font-weight: 400;
                    margin-top: -2px;
                }
                .icon-btn {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    font-size: 0.9rem;
                    font-weight: 500;
                    color: #1a1a1a;
                }
                .icon {
                    font-size: 1.2rem;
                }
                .cart-btn {
                    position: relative;
                }
                .badge {
                    position: absolute;
                    top: -8px;
                    left: 15px;
                    background: var(--primary-accent);
                    color: white;
                    font-size: 0.7rem;
                    padding: 2px 5px;
                    border-radius: 10px;
                    min-width: 18px;
                    text-align: center;
                }
                .lang-selector {
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    font-size: 0.85rem;
                    font-weight: 600;
                    border-left: 1px solid #eee;
                    padding-left: 20px;
                    margin-left: 10px;
                }
                @media (max-width: 992px) {
                    .nav-group.left, .label { display: none; }
                    .nav-content { grid-template-columns: auto 1fr auto; }
                }
            `}</style>
    </header>
  );
}
