import { useDispatch } from 'react-redux';
import { addItem } from './CartSlice.js';

const products = [
  { id: 1, name: 'Monstera Deliciosa', category: 'Statement plants', price: 28, image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=900&q=85', description: 'Beautiful split leaves that bring a tropical feel.' },
  { id: 2, name: 'Snake Plant', category: 'Easy care', price: 22, image: 'https://images.unsplash.com/photo-1593482892290-f54927ae2b70?auto=format&fit=crop&w=900&q=85', description: 'A resilient favorite for bright or low-light rooms.' },
  { id: 3, name: 'Golden Pothos', category: 'Trailing plants', price: 18, image: 'https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=900&q=85', description: 'Heart-shaped leaves that look lovely on shelves.' },
  { id: 4, name: 'Peace Lily', category: 'Flowering plants', price: 26, image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=900&q=85', description: 'Elegant deep-green foliage and graceful white blooms.' },
  { id: 5, name: 'Rubber Plant', category: 'Statement plants', price: 32, image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=85', description: 'Glossy leaves make a bold, modern statement.' },
  { id: 6, name: 'ZZ Plant', category: 'Easy care', price: 24, image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=900&q=85', description: 'Low-maintenance greenery for busy plant parents.' }
];

export default function ProductList() {
  const dispatch = useDispatch();

  return (
    <section className="products-section" id="plants">
      <div className="section-heading">
        <span className="eyebrow">FIND YOUR GREEN</span>
        <h2>Plants for every space</h2>
        <p>Choose a new favorite and let your space grow.</p>
      </div>
      <div className="product-grid">
        {products.map((product) => (
          <article className="product-card" key={product.id}>
            <img src={product.image} alt={product.name} loading="lazy" />
            <div className="product-info">
              <span className="product-category">{product.category}</span>
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <div className="product-bottom">
                <strong>${product.price.toFixed(2)}</strong>
                <button className="small-button" onClick={() => dispatch(addItem(product))}>
                  Add to cart
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}