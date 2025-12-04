import React, { useState, useEffect } from 'react';
import logo from './images/logo1.jpg';
import { FaArrowLeft } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const Orders = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [editOrderId, setEditOrderId] = useState(null);
  const [newQuantity, setNewQuantity] = useState(1);
  const [newOrderName, setNewOrderName] = useState('');
  const [newOrderPrice, setNewOrderPrice] = useState(0);

  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem('orders')) || [];
    if (savedOrders.length === 0) {
      const sampleOrder = {
        id: Date.now(),
        name: "Sample Dish",
        quantity: 2,
        price: 150,
        date: new Date().toISOString().split('T')[0],
      };
      setOrders([sampleOrder]);
      localStorage.setItem('orders', JSON.stringify([sampleOrder]));
    } else {
      setOrders(savedOrders);
    }
  }, []);

  const saveOrders = (orders) => {
    localStorage.setItem('orders', JSON.stringify(orders));
  };


  // Helper to get color for order type
  const getOrderTypeColor = (name = '') => {
    const lower = name.toLowerCase();
    if (lower.includes('vegan')) return '#00e676'; // pure green
    if (lower.includes('non-veg') || lower.includes('nonveg') || lower.includes('chicken') || lower.includes('mutton') || lower.includes('egg')) return '#e53935'; // red
    if (lower.includes('veg')) return '#43a047'; // green
    return null;
  };

  const displayOrders = () => {
    if (orders.length === 0) {
      return <div style={styles.noOrders}>You have no orders yet.</div>;
    }

    return orders.map((order) => {
      const color = getOrderTypeColor(order.name);
      let badgeText = '';
      if (color === '#00e676') badgeText = 'Vegan';
      else if (color === '#e53935') badgeText = 'Non-Veg';
      else if (color === '#43a047') badgeText = 'Veg';
      return (
        <div key={order.id} style={styles.orderItem}>
          <div>
            <div style={styles.orderDetails}>
              {order.name} (x{order.quantity}){' '}
              {badgeText && (
                <span style={{
                  display: 'inline-block',
                  background: color,
                  color: '#fff',
                  borderRadius: 8,
                  fontSize: 12,
                  fontWeight: 700,
                  padding: '2px 10px',
                  marginLeft: 8,
                  letterSpacing: 1,
                  boxShadow: '0 1px 4px #0002',
                }}>{badgeText}</span>
              )}
            </div>
            <div style={styles.orderDate}>{`Ordered on: ${order.date}`}</div>
          </div>
          <div style={styles.orderPrice}>{`₹${(order.price * order.quantity).toFixed(2)}`}</div>
          <button onClick={() => handleEditOrder(order.id)}>Edit</button>
          <button onClick={() => handleDeleteOrder(order.id)}>Delete</button>
        </div>
      );
    });
  };

  const handleEditOrder = (id) => {
    const orderToEdit = orders.find(order => order.id === id);
    setEditOrderId(id);
    setNewQuantity(orderToEdit.quantity);
  };

  const handleUpdateOrder = () => {
    const updatedOrders = orders.map(order => 
      order.id === editOrderId ? { ...order, quantity: newQuantity } : order
    );
    setOrders(updatedOrders);
    saveOrders(updatedOrders);
    setEditOrderId(null);
    setNewQuantity(1);
  };

  const handleDeleteOrder = (id) => {
    const updatedOrders = orders.filter(order => order.id !== id);
    setOrders(updatedOrders);
    saveOrders(updatedOrders);
  };

  const addUserOrder = () => {
    if (!newOrderName || newOrderPrice <= 0) {
      alert("Please enter a valid order name and price.");
      return;
    }

    const newOrder = {
      id: Date.now(),
      name: newOrderName,
      quantity: newQuantity,
      price: newOrderPrice,
      date: new Date().toISOString().split('T')[0],
    };

    const updatedOrders = [...orders, newOrder];
    setOrders(updatedOrders);
    saveOrders(updatedOrders);
    setNewOrderName('');
    setNewOrderPrice(0);
    setNewQuantity(1);
  };



  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 24, marginBottom: 18 }}>
        {/* Back Button */}
        <button
          style={{
            padding: '12px 18px',
            background: 'linear-gradient(90deg, #43e97b 0%, #38f9d7 100%)',
            color: '#fff',
            border: 'none',
            borderRadius: 12,
            fontWeight: 700,
            fontSize: '1.08rem',
            cursor: 'pointer',
            boxShadow: '0 2px 8px rgba(56,249,215,0.12)',
            transition: 'background 0.2s, box-shadow 0.2s, transform 0.2s',
            marginRight: 12
          }}
          onClick={() => navigate(-1)}
        >
          <FaArrowLeft style={{ marginRight: 6, verticalAlign: 'middle' }} /> Back
        </button>
        {/* Centered Logo */}
        <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
          <img src={logo} alt="Cloud Kitchen Logo" style={{ width: 180, height: 60, objectFit: 'contain' }} />
        </div>
        {/* Add Items Button */}
        <button
          style={{
            padding: '12px 32px',
            background: 'linear-gradient(90deg, #28f3ceff 0%, #38f9d7 100%)',
            color: '#fff',
            border: 'none',
            borderRadius: 18,
            fontWeight: 700,
            fontSize: '1.08rem',
            cursor: 'pointer',
            boxShadow: '0 2px 8px rgba(56,249,215,0.12)',
            transition: 'background 0.2s, box-shadow 0.2s, transform 0.2s',
            marginRight: 12
          }}
          onClick={() => window.location.href = 'http://192.168.0.105:3000/dlhome'}
        >
          Add Items
        </button>
      </div>
  <div style={{ ...styles.ordersContainer, marginTop: 30 }}>
        <div style={{ ...styles.ordersTitle, fontSize: 32, color: '#ffe082', letterSpacing: 1, fontWeight: 900, marginBottom: 32 }}>Your Orders</div>
        <div>{displayOrders()}</div>

        {editOrderId && (
          <div>
            <h3 style={{ ...styles.editTitle, color: '#ffe082', fontWeight: 700 }}>Edit Order</h3>
            <input
              type="number"
              value={newQuantity}
              onChange={(e) => setNewQuantity(Number(e.target.value) > 0 ? Number(e.target.value) : 1)}
              min="1"
              style={styles.quantityInput}
            />
            <button onClick={handleUpdateOrder} style={{ ...styles.updateButton, background: 'linear-gradient(90deg, #ffb347 0%, #ffcc33 100%)', color: '#232526', fontWeight: 700 }}>Update</button>
          </div>
        )}

        <div style={styles.addOrderSection}>
          <h3 style={{ ...styles.addOrderTitle, color: '#ffe082', fontWeight: 700 }}>Add Your Order</h3>
          <input
            type="text"
            value={newOrderName}
            onChange={(e) => setNewOrderName(e.target.value)}
            placeholder="Order Name"
            style={styles.orderInput}
          />
          <input
            type="number"
            value={newOrderPrice}
            onChange={(e) => setNewOrderPrice(Number(e.target.value))}
            placeholder="Order Price"
            min="0"
            style={styles.orderInput}
          />
          <input
            type="number"
            value={newQuantity}
            onChange={(e) => setNewQuantity(Number(e.target.value) > 0 ? Number(e.target.value) : 1)}
            placeholder="Quantity"
            min="1"
            style={styles.orderInput}
          />
          <button
            style={{
              ...styles.addOrderButton,
              background: 'linear-gradient(90deg, #4CAF50 0%, #8bc34a 100%)',
              color: '#fff',
              fontWeight: 700,
              fontSize: 18,
              padding: '12px 32px',
              borderRadius: 30,
              marginTop: 18,
              boxShadow: '0 2px 8px #0002',
              letterSpacing: '0.5px',
              transition: 'background 0.2s, color 0.2s, transform 0.2s',
            }}
            onClick={addUserOrder}
          >
            Add Order
          </button>
        </div>
      </div>
    </div>
  );
};

// CSS styles
const styles = {
  body: {
    fontFamily: 'Arial, sans-serif',
    margin: 0,
    padding: 0,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    backgroundColor: '#000',
    minHeight: '100vh',
  },
  logo: {
    marginTop: '20px',
    width: '150px',
    height: 'auto',
  },
  ordersContainer: {
    margin: '50px',
    marginTop: '10px',
    width: '80%',
    maxWidth: '800px',
    backgroundColor: 'rgba(78, 76, 76, 0.6)',
    padding: '20px',
    borderRadius: '10px',
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
  },
  ordersTitle: {
    fontSize: '24px',
    fontWeight: 'bold',
    marginBottom: '20px',
    color: '#f5f0f0',
    textAlign: 'center',
  },
  orderItem: {
    borderBottom: '1px solid #eae4e4',
    padding: '15px 0',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderDetails: {
    fontSize: '16px',
    color: '#f7f5f5',
  },
  orderPrice: {
    fontWeight: 'bold',
    color: '#fbf8f8',
  },
  orderDate: {
    fontSize: '14px',
    color: '#e4e4e4',
  },
  // editButton and deleteButton styles removed for default/trendy look
  noOrders: {
    textAlign: 'center',
    color: '#f5f5f5',
  },
  editTitle: {
    marginTop: '20px',
    color: '#fff',
  },
  quantityInput: {
    width: '60px',
    marginRight: '10px',
  },
  updateButton: {
    backgroundColor: '#2196F3',
    color: 'white',
    padding: '10px 15px',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
  },
  addOrderSection: {
    marginTop: '30px',
  },
  addOrderTitle: {
    color: '#fff',
  },
  orderInput: {
    margin: '5px',
    padding: '10px',
    borderRadius: '5px',
    border: '1px solid #ccc',
    width: '200px',
  },
  addOrderButton: {
    backgroundColor: '#4CAF50',
    color: 'white',
    padding: '10px 15px',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    marginTop: '10px',
  },
};

export default Orders;
