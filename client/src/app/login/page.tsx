'use client';
import Link from 'next/link';

export default function Login() {
    return (
        <div className="auth-page container section-padding">
            <div className="auth-card glass">
                <h1 className="logo-text">Chitral-<span>চিত্রাল</span></h1>
                <h2>Welcome Back</h2>
                <p>Login to your account to manage orders and wishlist.</p>

                <form className="auth-form">
                    <div className="form-group">
                        <label>Email Address</label>
                        <input type="email" placeholder="email@example.com" />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input type="password" placeholder="••••••••" />
                    </div>
                    <div className="forgot-pass">
                        <Link href="/forgot-password">Forgot Password?</Link>
                    </div>

                    <button className="btn-primary w-full">Login</button>
                </form>

                <div className="auth-footer">
                    <p>Don't have an account? <Link href="/register">Register Now</Link></p>
                </div>
            </div>

            <style jsx>{`
        .auth-page {
          display: flex;
          justify-content: center;
          min-height: calc(100vh - var(--nav-height) - 100px);
          align-items: center;
        }
        .auth-card {
          width: 100%;
          max-width: 450px;
          padding: 50px;
          border-radius: 25px;
          text-align: center;
        }
        .logo-text { font-size: 2rem; margin-bottom: 20px; }
        .logo-text span { color: var(--secondary-green); }
        h2 { font-size: 1.5rem; margin-bottom: 10px; }
        p { color: var(--text-light); font-size: 0.95rem; margin-bottom: 30px; }
        
        .auth-form { text-align: left; }
        .form-group { margin-bottom: 20px; }
        label { display: block; margin-bottom: 8px; font-weight: 500; font-size: 0.9rem; }
        input {
          width: 100%;
          padding: 12px 15px;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          outline: none;
        }
        .forgot-pass { text-align: right; margin-bottom: 25px; }
        .forgot-pass a { font-size: 0.85rem; color: var(--primary-blue); font-weight: 500; }
        
        .auth-footer { margin-top: 30px; border-top: 1px solid #e2e8f0; padding-top: 20px; }
        .auth-footer a { color: var(--primary-blue); font-weight: 600; }
      `}</style>
        </div>
    );
}
