/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState } from 'react';
import logoImage from './images/logo1.jpg';
import './styles/dlcart.css';
const menuLinks = {
  vegCart: '/dlveg.html',
  nonvegCart: '/dlnonveg.html',
  veganCart: '/dlvegan.html',
};

const CartSection = ({ cartKey, label }) => {
  // Read cart from localStorage on mount
  const [cart, setCart] = useState(() => {
    try {
      const stored = localStorage.getItem(cartKey);
      return stored ? JSON.parse(stored) : {};
    } catch {
      return {};
    }
  });
  // Calculate subtotal dynamically
  const subtotal = Object.values(cart).reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const increaseQuantity = (name) => {
    setCart(prevCart => {
      const updated = {
        ...prevCart,
        [name]: { ...prevCart[name], quantity: prevCart[name].quantity + 1 },
      };
      localStorage.setItem(cartKey, JSON.stringify(updated));
      return updated;
    });
  };

  const decreaseQuantity = (name) => {
    setCart(prevCart => {
      let updated;
      if (prevCart[name].quantity > 1) {
        updated = {
          ...prevCart,
          [name]: { ...prevCart[name], quantity: prevCart[name].quantity - 1 },
        };
      } else {
        updated = { ...prevCart };
        delete updated[name];
      }
      localStorage.setItem(cartKey, JSON.stringify(updated));
      return updated;
    });
  };

  const removeItem = (name) => {
    setCart(prevCart => {
      const updated = { ...prevCart };
      delete updated[name];
      localStorage.setItem(cartKey, JSON.stringify(updated));
      return updated;
    });
  };


  // Listen for localStorage changes (e.g., from menu page)
  React.useEffect(() => {
    const syncCart = () => {
      try {
        const stored = localStorage.getItem(cartKey);
        setCart(stored ? JSON.parse(stored) : {});
      } catch {}
    };
    window.addEventListener('storage', syncCart);
    // Also sync on mount
    syncCart();
    return () => window.removeEventListener('storage', syncCart);
  }, [cartKey]);

  // Track last added item for highlight
  const [lastAdded, setLastAdded] = React.useState(null);

  // Listen for localStorage changes (e.g., from menu page)
  React.useEffect(() => {
    const syncCart = () => {
      try {
        const stored = localStorage.getItem(cartKey);
        const parsed = stored ? JSON.parse(stored) : {};
        // Find the most recently added item
        const prevKeys = Object.keys(cart);
        const newKeys = Object.keys(parsed);
        const added = newKeys.find(k => !prevKeys.includes(k));
        setLastAdded(added || null);
        setCart(parsed);
      } catch {}
    };
    window.addEventListener('storage', syncCart);
    // Also sync on mount
    syncCart();
    return () => window.removeEventListener('storage', syncCart);
    // eslint-disable-next-line
  }, [cartKey]);

  // Remove highlight after animation
  React.useEffect(() => {
    if (lastAdded) {
      const timeout = setTimeout(() => setLastAdded(null), 1200);
      return () => clearTimeout(timeout);
    }
  }, [lastAdded]);

  return (
    <div className="cart-section">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <h2 style={{
          margin: 0,
          marginTop: 16,
          fontWeight: 700,
          letterSpacing: 1,
          fontSize: '1.1rem',
          textTransform: 'uppercase',
          color: '#43e97b',
          textShadow: '0 1px 4px #222, 0 1px 0 #38f9d7'
        }}>{label} Cart</h2>
        <button
          className="add-item-btn trendy-btn"
          style={{
            background: 'linear-gradient(90deg, #ff5858 0%, #f09819 100%)',
            color: '#fff',
            border: 'none',
            borderRadius: 12,
            padding: '10px 22px',
            fontWeight: 700,
            fontSize: '1.05rem',
            cursor: 'pointer',
            marginLeft: 12,
            transition: 'background 0.2s, box-shadow 0.2s, transform 0.2s',
            boxShadow: '0 2px 12px rgba(167,112,239,0.12)',
          }}
          onClick={() => window.location.href = menuLinks[cartKey]}
        >
          Add Item
        </button>
      </div>

      <div className="cart-container">
        {Object.keys(cart).length === 0 ? (
          <div className="empty-message">Your cart is empty!</div>
        ) : (
          Object.entries(cart).map(([name, { quantity, price }]) => (
            <div key={name} className={`cart-item${lastAdded === name ? ' cart-item-added' : ''}`}>
              <div className="item-info">
                <span className="cart-item-name">{name}</span>
                <span className="cart-item-price">₹{(quantity * price).toFixed(2)}</span>
              </div>
              <div className="quantity-controls">
                <button onClick={() => decreaseQuantity(name)} disabled={quantity === 1}>-</button>
                <span className="quantity-display">{quantity}</span>
                <button onClick={() => increaseQuantity(name)}>+</button>
              </div>
              <button className="delete-button" onClick={() => removeItem(name)}>Delete</button>
            </div>
          ))
        )}
      </div>
  <div className="subtotal">Subtotal: ₹{subtotal}</div>
    </div>
  );
};



const cartTypes = [
  { key: 'vegCart', label: 'Veg' },
  { key: 'nonvegCart', label: 'Non-Veg' },
  { key: 'veganCart', label: 'Vegan' },
];


const getCartSubtotal = (cartKey) => {
  try {
    const stored = localStorage.getItem(cartKey);
    const cart = stored ? JSON.parse(stored) : {};
    return Object.values(cart).reduce((sum, item) => sum + (item.price * item.quantity), 0);
  } catch {
    return 0;
  }
};

const CartPage = () => {
  // State to trigger re-render on storage change
  const [total, setTotal] = React.useState(() => {
    return cartTypes.reduce((sum, cart) => sum + getCartSubtotal(cart.key), 0);
  });

  React.useEffect(() => {
    const syncTotal = () => {
      setTotal(cartTypes.reduce((sum, cart) => sum + getCartSubtotal(cart.key), 0));
    };
    window.addEventListener('storage', syncTotal);
    // Also sync on mount
    syncTotal();
    // Poll for local changes every 500ms
    const interval = setInterval(syncTotal, 500);
    return () => {
      window.removeEventListener('storage', syncTotal);
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="cart-page" style={{ position: 'relative' }}>
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 24, marginTop: 16 }}>
        <img
          src={logoImage}
          alt="Dailyloads Logo"
          style={{
            width: 370,
            height: 80,
            objectFit: 'cover',
            borderRadius: 18
          }}
        />
      </div>
      <button
        className="trendy-back-btn"
        style={{
    position: 'absolute',
    top: 24,
    right: 32,
          zIndex: 10,
          background: 'linear-gradient(90deg, #43e97b 0%, #38f9d7 100%)',
          color: '#fff',
          border: 'none',
          borderRadius: '50%',
    width: 44,
    height: 44,
          fontSize: 22,
          fontWeight: 700,
          boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'transform 0.2s',
        }}
        title="Back"
        onClick={() => window.location.href = '/home'}
      >
        &#8592;
      </button>
      <div className="cart-columns">
        {cartTypes.map(cart => (
          <CartSection key={cart.key} cartKey={cart.key} label={cart.label} />
        ))}
      </div>
      <div style={{
  marginTop: 36,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  width: '100%',
      }}>
        <div style={{
          color: '#fff',
          fontWeight: 600,
          fontSize: 22,
          padding: '10px 24px',
          background: 'rgba(0,0,0,0.5)',
          borderRadius: 8,
          textAlign: 'center',
          marginBottom: 18,
        }}>
          Total: ₹{total}
        </div>
        <button
          className="trendy-btn proceed-btn"
          style={{
            fontSize: 20,
            fontWeight: 600,
            padding: '12px 40px',
            borderRadius: 8,
            background: 'linear-gradient(90deg, #43e97b 0%, #38f9d7 100%)',
            color: '#fff',
            border: 'none',
            cursor: 'pointer',
            boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
            transition: 'background 0.2s, box-shadow 0.2s, transform 0.2s',
          }}
          onClick={() => {
            if (total === 0) {
              alert('Your cart is empty!');
            } else {
              // Redirect to official payment page (e.g., Paytm)
              window.location.href = 'https://paytm.com/';
            }
          }}
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default CartPage;
