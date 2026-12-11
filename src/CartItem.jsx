import { useDispatch, useSelector } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice.js';

export default function CartItem() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (items.length === 0) {
    return (
      <section className="cart-section" id="cart">
        <div className="empty-cart">
          <span className="empty-icon">✿</span>
          <h2>Your cart is waiting to bloom</h2>
          <p>Add a plant you love and it will appear here.</p>
          <a className="primary-button" href="#plants">Explore plants</a>
        </div>
      </section>
    );
  }

  return (
    <section className="cart-section" id="cart">
      <div className="section-heading">
        <span className="eyebrow">YOUR SELECTION</span>
        <h2>Shopping cart</h2>
      </div>
      <div className="cart-layout">
        <div className="cart-list">
          {items.map((item) => (
            <article className="cart-row" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div className="cart-product">
                <h3>{item.name}</h3>
                <span>${item.price.toFixed(2)} each</span>
                <button className="remove-button" onClick={() => dispatch(removeItem(item.id))}>Remove</button>
              </div>
              <div className="quantity-control">
                <button aria-label={`Decrease ${item.name} quantity`} onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}>−</button>
                <span>{item.quantity}</span>
                <button aria-label={`Increase ${item.name} quantity`} onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}>+</button>
              </div>
              <strong className="line-total">${(item.price * item.quantity).toFixed(2)}</strong>
            </article>
          ))}
        </div>
        <aside className="cart-summary">
          <h3>Order summary</h3>
          <div><span>Items</span><span>{items.reduce((sum, item) => sum + item.quantity, 0)}</span></div>
          <div className="summary-total"><span>Subtotal</span><strong>${total.toFixed(2)}</strong></div>
          <p>Shipping and taxes are calculated at checkout.</p>
          <button className="checkout-button" onClick={() => window.alert('Thank you! Checkout is a demo for this project.')}>Continue to checkout</button>
        </aside>
      </div>
    </section>
  );
}