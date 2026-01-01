'use client';

import { ShoppingBag, Heart, User, Search, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function Home() {
  const [cartItems] = useState(3);

  const products = [
    {
      id: 1,
      name: 'Nike Air Max 270',
      price: 149.99,
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
    },
    {
      id: 2,
      name: 'Adidas Ultraboost 22',
      price: 129.99,
      image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=400&fit=crop',
    },
    {
      id: 3,
      name: 'Classic Leather Handbag',
      price: 89.99,
      image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w-400&h=400&fit=crop',
    },
    {
      id: 4,
      name: 'Puma RS-X',
      price: 109.99,
      image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=400&h=400&fit=crop',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <div className="announcement-bar">
        🎉 FREE SHIPPING ON ORDERS OVER $50 | 30-DAY RETURNS
      </div>

      <header className="main-header">
        <div className="container">
          <div className="header-content">
            <Link href="/" className="logo">
              StyleStep
            </Link>

            <div className="flex items-center gap-4">
              <button className="icon-btn">
                <Search size={24} />
              </button>
              <button className="icon-btn">
                <Heart size={24} />
              </button>
              <Link href="/cart" className="icon-btn relative">
                <ShoppingBag size={24} />
                {cartItems > 0 && (
                  <span className="cart-count">{cartItems}</span>
                )}
              </Link>
              <button className="icon-btn">
                <User size={24} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Step Into <span className="text-primary">Style</span>
            </h1>
            <p className="hero-subtitle">
              Discover the latest trends in shoes and accessories for every occasion. 
              Up to 50% off on selected items!
            </p>
            <div className="hero-actions">
              <Link href="/shop" className="btn btn-primary">
                Shop Now <ChevronRight className="ml-2" />
              </Link>
              <Link href="/sale" className="btn btn-secondary">
                View Sale
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="products-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Featured Products</h2>
            <Link href="/shop" className="text-primary font-semibold">
              View all →
            </Link>
          </div>
          
          <div className="products-grid">
            {products.map((product) => (
              <Link href={`/product/${product.id}`} key={product.id}>
                <div className="product-card">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="product-image"
                  />
                  <div className="product-info">
                    <h3 className="product-name">{product.name}</h3>
                    <p className="product-price">${product.price.toFixed(2)}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="main-footer mt-auto">
        <div className="container">
          <div className="footer-content">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4">StyleStep</h2>
              <p className="mb-6">
                Your one-stop destination for fashionable shoes and accessories.
              </p>
              <div className="social-icons justify-center">
                <a href="#" className="social-icon">FB</a>
                <a href="#" className="social-icon">TW</a>
                <a href="#" className="social-icon">IG</a>
              </div>
            </div>
            
            <div className="copyright">
              <p>&copy; {new Date().getFullYear()} StyleStep. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}