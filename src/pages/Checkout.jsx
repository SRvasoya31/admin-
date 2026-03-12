import React, { useMemo, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import CartSummary from '../components/CartSummary';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';
const RAZORPAY_KEY = import.meta.env.VITE_RAZORPAY_KEY_ID;

const initialCart = [
  {
    productId: '6652f91f45f8e9d3f3aa0011',
    name: 'GadgetHub Noise-Cancelling Headphones',
    price: 3499,
    quantity: 1,
  },
  {
    productId: '6652f91f45f8e9d3f3aa0012',
    name: 'GadgetHub Smartwatch Pro',
    price: 5999,
    quantity: 1,
  },
];

const loadRazorpayScript = () =>
  new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });

function Checkout() {
  const navigate = useNavigate();
  const [cartProducts] = useState(initialCart);
  const [isPaying, setIsPaying] = useState(false);
  const [address, setAddress] = useState({
    fullName: '',
    phone: '',
    line1: '',
    line2: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'India',
  });

  const totalAmount = useMemo(() => {
    const subtotal = cartProducts.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const shipping = subtotal > 999 ? 0 : 99;
    return subtotal + shipping;
  }, [cartProducts]);

  const handleAddressChange = (event) => {
    const { name, value } = event.target;
    setAddress((prev) => ({ ...prev, [name]: value }));
  };

  const handlePayment = async () => {
    setIsPaying(true);

    try {
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        alert('Unable to load Razorpay checkout. Please try again.');
        setIsPaying(false);
        return;
      }

      const { data: order } = await axios.post(`${API_BASE}/api/payment/create-order`, {
        amount: totalAmount,
        currency: 'INR',
      });

      const options = {
        key: RAZORPAY_KEY,
        amount: order.amount,
        currency: order.currency,
        name: 'GadgetHub',
        description: 'Secure payment for your order',
        order_id: order.id,
        prefill: {
          name: address.fullName,
          contact: address.phone,
        },
        theme: {
          color: '#2563eb',
        },
        method: {
          card: true,
          upi: true,
          netbanking: true,
          wallet: true,
        },
        handler: async function onPaymentSuccess(response) {
          await axios.post(`${API_BASE}/api/order/verify-and-save`, {
            ...response,
            userId: '6652f91f45f8e9d3f3aa0001',
            products: cartProducts,
            totalAmount,
            shippingAddress: address,
          });

          navigate('/order-success', {
            state: {
              paymentId: response.razorpay_payment_id,
              orderId: response.razorpay_order_id,
            },
          });
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error) {
      alert(error?.response?.data?.message || 'Payment initialization failed.');
    } finally {
      setIsPaying(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <section style={styles.leftPanel}>
          <h1 style={styles.title}>Checkout</h1>
          <p style={styles.subtitle}>Complete your GadgetHub order with secure Razorpay payment.</p>

          <div style={styles.card}>
            <h2 style={styles.sectionTitle}>Shipping Address</h2>
            <div style={styles.grid}>
              {[
                ['fullName', 'Full Name'],
                ['phone', 'Phone Number'],
                ['line1', 'Address Line 1'],
                ['line2', 'Address Line 2'],
                ['city', 'City'],
                ['state', 'State'],
                ['postalCode', 'Postal Code'],
                ['country', 'Country'],
              ].map(([key, label]) => (
                <label key={key} style={styles.label}>
                  {label}
                  <input
                    type="text"
                    name={key}
                    value={address[key]}
                    onChange={handleAddressChange}
                    required={key !== 'line2'}
                    style={styles.input}
                  />
                </label>
              ))}
            </div>
          </div>

          <button type="button" style={styles.payButton} onClick={handlePayment} disabled={isPaying}>
            {isPaying ? 'Processing...' : 'Pay with Razorpay'}
          </button>
        </section>

        <CartSummary products={cartProducts} />
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    background: '#f3f4f6',
    padding: '32px 16px',
  },
  container: {
    maxWidth: '1100px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: '1.6fr 1fr',
    gap: '24px',
    alignItems: 'start',
  },
  leftPanel: {
    background: '#fff',
    borderRadius: '16px',
    boxShadow: '0 12px 32px rgba(17, 24, 39, 0.08)',
    border: '1px solid #e5e7eb',
    padding: '24px',
  },
  title: {
    margin: 0,
    fontSize: '2rem',
  },
  subtitle: {
    marginTop: '8px',
    color: '#4b5563',
    marginBottom: '20px',
  },
  card: {
    border: '1px solid #e5e7eb',
    borderRadius: '12px',
    padding: '16px',
  },
  sectionTitle: {
    marginTop: 0,
    marginBottom: '12px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    gap: '12px',
  },
  label: {
    display: 'grid',
    gap: '6px',
    fontWeight: 600,
    color: '#374151',
  },
  input: {
    border: '1px solid #d1d5db',
    borderRadius: '8px',
    padding: '10px 12px',
    fontSize: '0.95rem',
  },
  payButton: {
    marginTop: '20px',
    width: '100%',
    background: 'linear-gradient(90deg, #2563eb, #4f46e5)',
    color: '#fff',
    border: 'none',
    borderRadius: '10px',
    padding: '14px 16px',
    fontSize: '1rem',
    fontWeight: 700,
    cursor: 'pointer',
  },
};

export default Checkout;
