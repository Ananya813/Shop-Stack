require('dotenv').config()
const express = require('express')
const cors = require('cors')
const { clerkMiddleware, requireAuth, getAuth } = require('@clerk/express')

const app = express()
const port = process.env.PORT || 4000

app.use(cors({ origin: process.env.CLIENT_ORIGIN || '*', credentials: true }))
app.use(express.json())
const hasClerk = Boolean(process.env.CLERK_SECRET_KEY && process.env.CLERK_PUBLISHABLE_KEY)
if (hasClerk) {
  app.use(clerkMiddleware())
}

app.get('/health', (req, res) => {
  res.json({ ok: true })
})

app.get('/api/profile', hasClerk ? requireAuth() : (req, _res, next) => next(), (req, res) => {
  if (!hasClerk) return res.json({ userId: null, note: 'Clerk disabled in dev' })
  const auth = getAuth(req)
  res.json({ userId: auth.userId })
})

// Order processing endpoints
app.post('/api/orders', (req, res) => {
  try {
    const { orderDetails, cartItems, totalPrice } = req.body;
    
    // Validate required fields
    if (!orderDetails || !cartItems || !totalPrice) {
      return res.status(400).json({ 
        error: 'Missing required fields: orderDetails, cartItems, totalPrice' 
      });
    }

    if (!orderDetails.name || !orderDetails.email || !orderDetails.phone || !orderDetails.address) {
      return res.status(400).json({ 
        error: 'Missing required order details: name, email, phone, address' 
      });
    }

    // Generate order ID
    const orderId = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    
    // Create order object
    const order = {
      id: orderId,
      orderDetails,
      cartItems,
      totalPrice,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
      estimatedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString() // 7 days from now
    };

    // In a real application, you would save this to a database
    console.log('New order received:', order);

    // Simulate processing delay
    setTimeout(() => {
      res.json({
        success: true,
        orderId: order.id,
        message: 'Order placed successfully',
        order
      });
    }, 1000);

  } catch (error) {
    console.error('Error processing order:', error);
    res.status(500).json({ 
      error: 'Internal server error while processing order' 
    });
  }
});

app.get('/api/orders/:orderId', (req, res) => {
  try {
    const { orderId } = req.params;
    
    // In a real application, you would fetch this from a database
    // For now, return a mock order
    const mockOrder = {
      id: orderId,
      orderDetails: {
        name: 'John Doe',
        email: 'john@example.com',
        phone: '+1234567890',
        address: '123 Main St, City, State 12345'
      },
      cartItems: {
        1: 2,
        2: 1
      },
      totalPrice: 25000,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
      estimatedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
    };

    res.json({
      success: true,
      order: mockOrder
    });

  } catch (error) {
    console.error('Error fetching order:', error);
    res.status(500).json({ 
      error: 'Internal server error while fetching order' 
    });
  }
});

app.listen(port, () => {
  console.log(`server listening on :${port}`)
})


