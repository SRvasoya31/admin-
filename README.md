# GadgetHub Razorpay Integration

## Backend setup

```bash
cd server
npm install
cp .env.example .env
npm run dev
```

## Frontend setup

```bash
npm install
cp .env.example .env
npm run dev
```

## APIs
- `POST /api/payment/create-order` - Creates Razorpay order.
- `POST /api/order/verify-and-save` - Verifies payment signature and saves order.
