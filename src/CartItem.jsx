import { useDispatch, useSelector } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice.js';

export default function CartItem({ onContinueShopping }) {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (items.length === 0) {
    return (
      <section className="cart-section" id="cart">
        <div className="empty-cart">
          <span className="empty-icon" aria-hidden="true">✿</span>
          <h2>Your shopping cart is empty</h2>
          <p>Discover our houseplants and choose a little green friend for your home.</p>
          <button className="primary-button" type="button" onClick={onContinueShopping}>Continue Shopping</button>
        </div>
      </section>
    );
  }

  return (
    <section className="cart-section" id="cart">
      <div className="section-heading">
        <span className="eyebrow">YOUR SELECTION</span>
        <h2>Shopping Cart</h2>
        <p>{totalItems} {totalItems === 1 ? 'item' : 'items'} in your cart</p>
      </div>

      <div className="cart-layout">
        <div className="cart-list">
          {items.map((item) => (
            <article className="cart-row" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div className="cart-product">
                <h3>{item.name}</h3>
                <span>Price: ${item.price.toFixed(2)}</span>
                <button className="remove-button" type="button" onClick={() => dispatch(removeItem(item.id))}>
                  Remove
                </button>
              </div>
              <div className="quantity-control" aria-label={`Quantity for ${item.name}`}>
                <button type="button" aria-label={`Decrease ${item.name} quantity`} onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}>−</button>
                <span aria-live="polite">{item.quantity}</span>
                <button type="button" aria-label={`Increase ${item.name} quantity`} onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}>+</button>
              </div>
              <strong className="line-total">${(item.price * item.quantity).toFixed(2)}</strong>
            </article>
          ))}
          <button className="continue-link" type="button" onClick={onContinueShopping}>← Continue Shopping</button>
        </div>

        <aside className="cart-summary">
          <h3>Cart Summary</h3>
          <div><span>Total items</span><span>{totalItems}</span></div>
          <div><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
          <div className="summary-total"><span>Total</span><strong>${subtotal.toFixed(2)}</strong></div>
          <p>Shipping and taxes are calculated at checkout.</p>
          <button className="checkout-button" type="button" onClick={() => window.alert('Thank you for shopping at Paradise Nursery!')}>
            Checkout
          </button>
        </aside>
      </div>
    </section>
  );
}