import { useEffect, useState } from "react";
import api from "../api";

function OrdersPage() {
  const [orders, setOrders] = useState([]);

  const loadOrders = async () => {
    const res = await api.get("/orders");
    setOrders(res.data);
  };

  useEffect(() => {
    loadOrders();
  }, []);

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div className="page-title-block">
          <h1>Comenzile mele</h1>
          <p>Istoric comenzi plasate în magazin.</p>
        </div>
      </div>

      {orders.map((order) => (
        <div key={order._id} className="section-card" style={{ marginBottom: 16 }}>
          <h3>Comandă #{order._id.slice(-5)}</h3>
          <p>Data: {new Date(order.createdAt).toLocaleString()}</p>
          <p><b>Total:</b> {order.total} lei</p>

          <div className="cart-list">
            {order.items.map((item) => (
              <div key={item.productId} className="cart-item">
                <div>
                  <div className="cart-title">{item.title}</div>
                  <div className="cart-subtitle">{item.price} lei / buc</div>
                </div>
                <span>Cantitate: {item.quantity}</span>
                <span>Total: {item.quantity * item.price} lei</span>
              </div>
            ))}
          </div>
        </div>
      ))}

      {orders.length === 0 && (
        <p style={{ marginTop: 20 }}>Nu ai plasat nicio comandă încă.</p>
      )}
    </div>
  );
}

export default OrdersPage;
