import React from 'react';

const formatCurrency = (value) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(value);

function CartSummary({ products = [] }) {
  const subtotal = products.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal > 999 ? 0 : 99;
  const total = subtotal + shipping;

  return (
    <aside style={styles.card}>
      <h2 style={styles.heading}>Order Summary</h2>
      <div style={styles.itemsList}>
        {products.map((item) => (
          <div key={item.productId} style={styles.lineItem}>
            <div>
              <p style={styles.productName}>{item.name}</p>
              <p style={styles.meta}>Qty: {item.quantity}</p>
            </div>
            <p style={styles.price}>{formatCurrency(item.price * item.quantity)}</p>
          </div>
        ))}
      </div>

      <div style={styles.priceDetails}>
        <div style={styles.row}>
          <span>Subtotal</span>
          <strong>{formatCurrency(subtotal)}</strong>
        </div>
        <div style={styles.row}>
          <span>Shipping</span>
          <strong>{shipping === 0 ? 'Free' : formatCurrency(shipping)}</strong>
        </div>
        <div style={styles.totalRow}>
          <span>Total</span>
          <strong>{formatCurrency(total)}</strong>
        </div>
      </div>
    </aside>
  );
}

const styles = {
  card: {
    background: '#fff',
    borderRadius: '16px',
    padding: '24px',
    boxShadow: '0 10px 30px rgba(17, 24, 39, 0.08)',
    border: '1px solid #e5e7eb',
    position: 'sticky',
    top: '24px',
  },
  heading: {
    fontSize: '1.25rem',
    marginBottom: '16px',
  },
  itemsList: {
    display: 'grid',
    gap: '12px',
    marginBottom: '20px',
  },
  lineItem: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '10px',
    borderBottom: '1px solid #f3f4f6',
    paddingBottom: '8px',
  },
  productName: {
    margin: 0,
    fontWeight: 600,
  },
  meta: {
    margin: 0,
    color: '#6b7280',
    fontSize: '0.9rem',
  },
  price: {
    margin: 0,
    fontWeight: 700,
  },
  priceDetails: {
    display: 'grid',
    gap: '8px',
  },
  row: {
    display: 'flex',
    justifyContent: 'space-between',
    color: '#374151',
  },
  totalRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: '8px',
    paddingTop: '10px',
    borderTop: '1px dashed #d1d5db',
    fontSize: '1.1rem',
  },
};

export default CartSummary;
