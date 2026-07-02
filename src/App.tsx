 import { useState } from 'react';
import './App.css';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

interface CartItem extends Product {
  quantity: number;
}

const PRODUCTS: Product[] = [
  { id: 1, name: 'Nike Sneakers', price: 25000, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200' },
  { id: 2, name: 'Wireless Headphones', price: 18000, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200' },
  { id: 3, name: 'Smart Watch', price: 35000, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200' },
  { id: 4, name: 'Backpack', price: 12000, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=200' },
  { id: 5, name: 'Sunglasses', price: 8000, image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=200' },
  { id: 6, name: 'T-Shirt', price: 5000, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=200' },
];

function App() {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const increaseQty = (id: number) => {
    setCart(prev => prev.map(item =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    ));
  };

  const decreaseQty = (id: number) => {
    setCart(prev =>
      prev.map(item =>
        item.id === id ? { ...item, quantity: item.quantity - 1 } : item
      ).filter(item => item.quantity > 0)
    );
  };

  const removeItem = (id: number) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const clearCart = () => setCart([]);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="container">
      <h1>🛒 E-Commerce Cart</h1>
      
      <div className="layout">
        {/* PRODUCTS */}
        <div className="products">
          <h2>Products</h2>
          <div className="grid">
            {PRODUCTS.map(product => (
              <div key={product.id} className="card">
                <img src={product.image} alt={product.name} />
                <h3>{product.name}</h3>
                <p>₦{product.price.toLocaleString()}</p>
                <button onClick={() => addToCart(product)}>Add to Cart</button>
              </div>
            ))}
          </div>
        </div>

        {/* CART */}
        <div className="cart">
          <h2>Your Cart ({cart.length})</h2>
          {cart.length === 0 ? (
            <p>Cart is empty</p>
          ) : (
            <>
              {cart.map(item => (
                <div key={item.id} className="cart-item">
                  <img src={item.image} alt={item.name} />
                  <div className="info">
                    <h4>{item.name}</h4>
                    <p>₦{item.price.toLocaleString()}</p>
                    <div className="qty-btns">
                      <button onClick={() => decreaseQty(item.id)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => increaseQty(item.id)}>+</button>
                    </div>
                  </div>
                  <button className="remove" onClick={() => removeItem(item.id)}>Remove</button>
                </div>
              ))}
              <div className="total">
                <h3>Total: ₦{total.toLocaleString()}</h3>
                <button className="clear" onClick={clearCart}>Clear Cart</button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;


