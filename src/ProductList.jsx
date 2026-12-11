import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice.js';

const plantCategories = [
  {
    name: 'Air Purifying Plants',
    plants: [
      { id: 1, name: 'Snake Plant', price: 22, image: 'https://images.unsplash.com/photo-1593482892290-f54927ae2b70?auto=format&fit=crop&w=900&q=85', description: 'A hardy indoor plant known for its upright leaves and easy care.' },
      { id: 2, name: 'Peace Lily', price: 26, image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=900&q=85', description: 'Elegant green foliage with beautiful white blooms.' }
    ]
  },
  {
    name: 'Aromatic Plants',
    plants: [
      { id: 3, name: 'Lavender', price: 19, image: 'https://images.unsplash.com/photo-1499002238440-d264edd596ec?auto=format&fit=crop&w=900&q=85', description: 'Fragrant purple blooms that bring a calming touch to your home.' },
      { id: 4, name: 'Jasmine', price: 24, image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=85', description: 'A graceful flowering plant with a sweet, delicate fragrance.' }
    ]
  },
  {
    name: 'Decorative Plants',
    plants: [
      { id: 5, name: 'Monstera Deliciosa', price: 28, image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=900&q=85', description: 'Iconic split leaves that create a lush tropical look.' },
      { id: 6, name: 'Golden Pothos', price: 18, image: 'https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=900&q=85', description: 'Trailing heart-shaped leaves, perfect for shelves and hanging pots.' },
      { id: 7, name: 'Rubber Plant', price: 32, image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=85', description: 'Glossy, deep-green leaves make a bold statement.' },
      { id: 8, name: 'ZZ Plant', price: 24, image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=900&q=85', description: 'A low-maintenance plant with shiny, elegant leaves.' }
    ]
  }
];

export default function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const isInCart = (id) => cartItems.some((item) => item.id === id);

  return (
    <section className="products-section" id="plants">
      <div className="section-heading">
        <span className="eyebrow">GROW YOUR COLLECTION</span>
        <h2>Our Houseplants</h2>
        <p>Find the perfect plant to bring life and freshness into your space.</p>
      </div>

      {plantCategories.map((category) => (
        <section className="plant-category" key={category.name}>
          <h3 className="category-title">{category.name}</h3>
          <div className="product-grid">
            {category.plants.map((plant) => {
              const added = isInCart(plant.id);
              return (
                <article className="product-card" key={plant.id}>
                  <img src={plant.image} alt={plant.name} loading="lazy" />
                  <div className="product-info">
                    <span className="product-category">{category.name}</span>
                    <h3>{plant.name}</h3>
                    <p>{plant.description}</p>
                    <div className="product-bottom">
                      <strong>${plant.price.toFixed(2)}</strong>
                      <button
                        className="small-button"
                        type="button"
                        disabled={added}
                        onClick={() => dispatch(addItem({ ...plant, category: category.name }))}
                      >
                        {added ? 'Added to Cart ✓' : 'Add to Cart'}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </section>
  );
}