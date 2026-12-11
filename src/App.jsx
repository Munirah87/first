import { useSelector } from 'react-redux';
import { useState } from 'react';
import AboutUs from './AboutUs.jsx';
import ProductList from './ProductList.jsx';
import CartItem from './CartItem.jsx';
import './App.css';

export default function App() {
  const [page, setPage] = useState('home');
  const cartCount = useSelector((state) => state.cart.items.reduce((sum, item) => sum + item.quantity, 0));

  const goTo = (nextPage) => {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-shell">
      <header className="site-header">
        <a className="brand" href="#" onClick={(event) => { event.preventDefault(); goTo('home'); }}>
          <span className="brand-mark">✿</span>
          <span>paradise<span className="brand-light">nursery</span></span>
        </a>
        <nav>
          <button className={page === 'home' ? 'nav-link active' : 'nav-link'} onClick={() => goTo('home')}>Home</button>
          <button className="nav-link" onClick={() => goTo('plants')}>Plants</button>
          <button className="nav-link" onClick={() => goTo('about')}>About us</button>
          <button className="cart-link" onClick={() => goTo('cart')}>Cart <span>{cartCount}</span></button>
        </nav>
      </header>

      {page === 'home' && (
        <main>
          <section className="hero">
            <div className="hero-content">
              <span className="eyebrow">GROW A HAPPIER HOME</span>
              <h1>Bring nature<br /> <em>closer to you.</em></h1>
              <p>Thoughtful plants for calmer corners, brighter days, and spaces that feel like you.</p>
              <button className="primary-button" onClick={() => goTo('plants')}>Get Started <span>→</span></button>
            </div>
            <div className="hero-note"><span>01 / 03</span><span>Make room for green</span></div>
          </section>
          <AboutUs />
          <ProductList />
        </main>
      )}

      {page === 'plants' && <main><ProductList /></main>}
      {page === 'about' && <main><AboutUs /></main>}
      {page === 'cart' && <main><CartItem /></main>}

      <footer className="site-footer">
        <a className="brand footer-brand" href="#" onClick={(event) => { event.preventDefault(); goTo('home'); }}>✿ paradise nursery</a>
        <p>Grow gently. Live beautifully.</p>
        <span>© {new Date().getFullYear()} Paradise Nursery</span>
      </footer>
    </div>
  );
}