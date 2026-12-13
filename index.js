require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const MilkProduct = require('./models/MilkProduct');
const Order = require('./models/Order');
const Subscription = require('./models/Subscription');
const Feedback = require('./models/Feedback');
const apiRoutes = require('./routes/apiRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use('/api', apiRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Sakas Milk Factory API Running' });
});

async function seedDefaults() {
  try {
    const adminEmail = 'admin@sakasmilk.com';
    const existingAdmin = await User.findOne({ email: adminEmail });
    if (!existingAdmin) {
      await User.create({
        name: 'Sakas Admin',
        email: adminEmail,
        phone: '9876543210',
        address: 'MIDC Dairy Road, Kolhapur',
        password: await bcrypt.hash('admin123', 10),
        role: 'admin'
      });
    }

    const demoUserEmail = 'farmer@sakasmilk.com';
    const existingUser = await User.findOne({ email: demoUserEmail });
    if (!existingUser) {
      await User.create({
        name: 'Ramesh Patil',
        email: demoUserEmail,
        phone: '9822112233',
        address: 'Karveer, Kolhapur',
        password: await bcrypt.hash('user123', 10),
        role: 'user'
      });
    }

    const pCount = await MilkProduct.countDocuments();
    if (pCount === 0) {
      await MilkProduct.insertMany([
        {
          name: 'Sakas Full Cream Buffalo Milk',
          category: 'Fresh Milk',
          price: 72,
          unit: '1 Liter',
          fatPercentage: '6.5%',
          stock: 500,
          image: '/images/milk-pack.svg',
          description: 'Farm-fresh rich buffalo milk with high cream content.'
        },
        {
          name: 'Sakas Farm Fresh Cow Milk',
          category: 'Fresh Milk',
          price: 58,
          unit: '1 Liter',
          fatPercentage: '3.8%',
          stock: 650,
          image: '/images/cow-banner.svg',
          description: 'Pure, light, and nutritious daily cow milk.'
        },
        {
          name: 'Pure Desi Cow Ghee',
          category: 'Ghee & Butter',
          price: 360,
          unit: '500 ml',
          fatPercentage: '99.8%',
          stock: 150,
          image: '/images/ghee-paneer.svg',
          description: 'Traditional aromatic pure dairy ghee.'
        },
        {
          name: 'Fresh Malai Paneer',
          category: 'Paneer & Curd',
          price: 95,
          unit: '200 gm',
          fatPercentage: '22.0%',
          stock: 220,
          image: '/images/ghee-paneer.svg',
          description: 'Soft and fresh cottage cheese made from pure milk.'
        }
      ]);
    }

    const oCount = await Order.countDocuments();
    if (oCount === 0) {
      await Order.insertMany([
        {
          userEmail: 'farmer@sakasmilk.com',
          userName: 'Ramesh Patil',
          phone: '9822112233',
          address: 'Karveer, Kolhapur',
          items: [{ productId: '1', name: 'Sakas Full Cream Buffalo Milk', price: 72, quantity: 2, unit: '1 Liter' }],
          totalAmount: 144,
          paymentMode: 'UPI',
          paymentStatus: 'Paid',
          orderStatus: 'Delivered'
        },
        {
          userEmail: 'farmer@sakasmilk.com',
          userName: 'Ramesh Patil',
          phone: '9822112233',
          address: 'Karveer, Kolhapur',
          items: [{ productId: '3', name: 'Pure Desi Cow Ghee', price: 360, quantity: 1, unit: '500 ml' }],
          totalAmount: 360,
          paymentMode: 'Cash on Delivery',
          paymentStatus: 'Pending',
          orderStatus: 'Pending'
        }
      ]);
    }

    const sCount = await Subscription.countDocuments();
    if (sCount === 0) {
      await Subscription.create({
        userEmail: 'farmer@sakasmilk.com',
        userName: 'Ramesh Patil',
        productName: 'Sakas Farm Fresh Cow Milk',
        planType: 'Daily Morning',
        litersPerDay: 2,
        monthlyAmount: 3480,
        status: 'Active'
      });
    }

    const fCount = await Feedback.countDocuments();
    if (fCount === 0) {
      await Feedback.create({
        name: 'Ramesh Patil',
        email: 'farmer@sakasmilk.com',
        rating: 5,
        message: 'Pure and fresh morning milk delivery every day without delay!',
        status: 'New'
      });
    }
  } catch (err) {
    console.error('Seed notice:', err.message);
  }
}

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/sakas_milk_factory')
  .then(async () => {
    console.log('Server Started');
    console.log('Connected to Database');
    await seedDefaults();
  })
  .catch((err) => console.error('DB Error:', err.message));

app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
