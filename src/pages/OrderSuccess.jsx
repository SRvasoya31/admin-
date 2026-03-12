import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function OrderSuccess() {
  const { state } = useLocation();

  return (
    <main style={styles.page}>
      <section style={styles.card}>
        <h1 style={styles.title}>✅ Payment Successful</h1>
        <p style={styles.text}>Thank you for shopping with GadgetHub! Your order has been confirmed.</p>
        <div style={styles.details}>
          <p><strong>Payment ID:</strong> {state?.paymentId || 'N/A'}</p>
          <p><strong>Order ID:</strong> {state?.orderId || 'N/A'}</p>
        </div>
        <Link to="/" style={styles.link}>Continue Shopping</Link>
      </section>
    </main>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    display: 'grid',
    placeItems: 'center',
    background: '#eff6ff',
    padding: '24px',
  },
  card: {
    maxWidth: '520px',
    width: '100%',
    background: '#fff',
    borderRadius: '16px',
    padding: '28px',
    boxShadow: '0 10px 24px rgba(30, 64, 175, 0.15)',
    textAlign: 'center',
  },
  title: {
    marginTop: 0,
    color: '#065f46',
  },
  text: {
    color: '#374151',
  },
  details: {
    textAlign: 'left',
    background: '#f9fafb',
    borderRadius: '10px',
    padding: '14px',
    margin: '18px 0',
  },
  link: {
    display: 'inline-block',
    textDecoration: 'none',
    color: '#1d4ed8',
    fontWeight: 700,
  },
};

export default OrderSuccess;
