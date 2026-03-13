'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Shop() {
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Fetch products from our local API
        fetch('http://localhost:5000/api/products')
            .then(res => res.json())
            .then(data => {
                setProducts(data.products || []);
                setLoading(false);
            })
            .catch(err => {
                console.error('Failed to fetch products', err);
                setLoading(false);
            });
    }, []);

    return (
        <div className="shop-page container section-padding">
            <div className="shop-header">
                <h1>All Products</h1>
                <p>Browse our collection of premium traditional wear and accessories.</p>
            </div>

            <div className="shop-layout">
                {/* Sidebar Filters */}
                <aside className="filters glass">
                    <h3>Filters</h3>
                    <div className="filter-group">
                        <h4>Category</h4>
                        <ul>
                            <li><input type="checkbox" id="jewelry" /> <label htmlFor="jewelry">Jewelry</label></li>
                            <li><input type="checkbox" id="accessories" /> <label htmlFor="accessories">Accessories</label></li>
                            <li><input type="checkbox" id="handicrafts" /> <label htmlFor="handicrafts">Handicrafts</label></li>
                        </ul>
                    </div>
                    <div className="filter-group">
                        <h4>Price Range</h4>
                        <input type="range" min="0" max="10000" />
                        <div className="price-labels">
                            <span>0 BDT</span>
                            <span>10,000 BDT</span>
                        </div>
                    </div>
                </aside>

                {/* Product Grid */}
                <main className="product-grid-container">
                    {loading ? (
                        <div className="loading">Loading products...</div>
                    ) : products.length > 0 ? (
                        <div className="product-grid">
                            {products.map((product) => (
                                <div key={product._id} className="product-card glass fade-in">
                                    <Link href={`/product/${product._id}`}>
                                        <div
                                            className="product-img"
                                            style={{ backgroundImage: `url(${product.images[0]})` }}
                                        ></div>
                                    </Link>
                                    <div className="product-info">
                                        <p className="p-category">{product.category}</p>
                                        <Link href={`/product/${product._id}`}>
                                            <h3>{product.name}</h3>
                                        </Link>
                                        <div className="rating">⭐⭐⭐⭐ ({product.numReviews})</div>
                                        <p className="price">BDT {product.price}</p>
                                        <button className="btn-primary-sm w-full">Add to Cart</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="no-products">
                            <h3>No products found.</h3>
                            <p>Try adjusting your filters or check back later!</p>
                        </div>
                    )}
                </main>
            </div>

            <style jsx>{`
        .shop-header { text-align: center; margin-bottom: 50px; }
        .shop-header h1 { font-size: 2.5rem; }
        .shop-header p { color: var(--text-light); margin-top: 10px; }

        .shop-layout {
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 40px;
        }

        .filters {
          padding: 25px;
          border-radius: 15px;
          height: fit-content;
          position: sticky;
          top: 100px;
        }
        .filters h3 { margin-bottom: 20px; border-bottom: 1px solid #e2e8f0; padding-bottom: 10px; }
        .filter-group { margin-bottom: 30px; }
        .filter-group h4 { font-size: 1rem; margin-bottom: 15px; }
        .filter-group ul { list-style: none; }
        .filter-group li { margin-bottom: 10px; display: flex; align-items: center; gap: 10px; font-size: 0.95rem; }
        
        .price-labels { display: flex; justify-content: space-between; font-size: 0.8rem; margin-top: 5px; }

        .product-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
          gap: 25px;
        }
        .product-card {
           padding: 15px;
           border-radius: 12px;
           transition: var(--transition);
        }
        .product-card:hover { transform: translateY(-5px); }
        .product-img {
          height: 250px;
          background-size: cover;
          background-position: center;
          border-radius: 10px;
          margin-bottom: 15px;
        }
        .p-category { font-size: 0.75rem; color: var(--secondary-green); font-weight: 700; text-transform: uppercase; }
        .product-info h3 { font-size: 1.1rem; margin: 5px 0; color: var(--text-dark); cursor: pointer; }
        .product-info h3:hover { color: var(--primary-blue); }
        .rating { font-size: 0.8rem; margin-bottom: 10px; }
        .price { font-size: 1.2rem; font-weight: 700; color: var(--primary-blue); margin-bottom: 15px; }

        .btn-primary-sm {
          background: var(--primary-blue);
          color: white;
          padding: 10px;
          border-radius: 6px;
          font-weight: 600;
        }

        .loading, .no-products { text-align: center; padding: 100px 0; }

        @media (max-width: 992px) {
          .shop-layout { grid-template-columns: 1fr; }
          .filters { display: none; }
        }
      `}</style>
        </div>
    );
}
