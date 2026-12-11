import { useState } from 'react';
import { useSelector } from 'react-redux';
import AboutUs from './AboutUs.jsx';
import ProductList from './ProductList.jsx';
import CartItem from './CartItem.jsx';
import './App.css';

export default function App() {
  const [page, setPage] = useState('landing');
  const cartItems = useSelector((state) => state.cart.items);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const navigate = (nextPage) => {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (page === 'landing') {
    return (
      <div className="app-shell landing-shell">
        <section className="hero landing-hero">
          <div className="hero-content">
            <span className="eyebrow">WELCOME TO</span>
            <h1>Paradise Nursery</h1>
            <p>Bring nature closer to you with beautiful indoor plants selected to make every space feel alive.</p>
            <button className="primary-button" onClick={() => navigate('plants')}>
              Get Started <span aria-hidden="true">→</span>
            </button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <header className="site-header">
        <button className="brand brand-button" onClick={() => navigate('landing')} aria-label="Paradise Nursery home">
          <span className="brand-mark">✿</span>
          <span>Paradise<span className="brand-light"> Nursery</span></span>
        </button>
        <nav aria-label="Main navigation">
          <button className={page === 'plants' ? 'nav-link active' : 'nav-link'} onClick={() => navigate('plants')}>Plants</button>
          <button className={page === 'about' ? 'nav-link active' : 'nav-link'} onClick={() => navigate('about')}>About us</button>
          <button className="cart-link" onClick={() => navigate('cart')} aria-label={`Shopping cart with ${cartCount} items`}>
            Cart <span>{cartCount}</span>
          </button>
        </nav>
      </header>

      <main>
        {page === 'plants' && <ProductList />}
        {page === 'about' && <AboutUs />}
        {page === 'cart' && <CartItem onContinueShopping={() => navigate('plants')} />}
      </main>

      <footer className="site-footer">
        <button className="brand footer-brand" onClick={() => navigate('landing')}>✿ Paradise Nursery</button>
        <p>Grow gently. Live beautifully.</p>
        <span>© {new Date().getFullYear()} Paradise Nursery</span>
      </footer>
    </div>
  );
}