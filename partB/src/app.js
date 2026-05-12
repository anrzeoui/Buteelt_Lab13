require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const mongoSanitize = require('express-mongo-sanitize');
const rateLimit = require('express-rate-limit');
const path = require('path');

const bookRoutes = require('./routes/book-routes');
const memberRoutes = require('./routes/member-routes');
const loanRoutes = require('./routes/loan-routes');
const dashboardRoutes = require('./routes/dashboard-routes');

const app = express();

// --- Middleware ---
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB injection хамгаалалт
app.use(mongoSanitize());

// Rate limiting — 15 минутад 100 хүсэлт
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { success: false, error: 'Хэт олон хүсэлт. 15 минутын дараа дахин оролдоно уу.' },
});
app.use('/api/', limiter);

// Static файлууд (frontend)
app.use(express.static(path.join(__dirname, 'public')));

// --- API Routes ---
app.use('/api/books', bookRoutes);
app.use('/api/members', memberRoutes);
app.use('/api/loans', loanRoutes);
app.use('/api/dashboard', dashboardRoutes);

// SPA fallback — бүх бусад route-д index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// --- Global Error Handler ---
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    error: process.env.NODE_ENV === 'production' ? 'Серверийн алдаа' : err.message,
  });
});

// --- Database Connection ---
const connectDB = async () => {
  const uri = process.env.NODE_ENV === 'test'
    ? process.env.MONGODB_URI_TEST
    : process.env.MONGODB_URI;

  await mongoose.connect(uri);
  console.log('✅ MongoDB холбогдлоо:', uri);
};

// --- Start Server ---
const PORT = process.env.PORT || 3000;

if (process.env.NODE_ENV !== 'test') {
  connectDB()
    .then(() => {
      app.listen(PORT, () => {
        console.log(`🚀 Server ажиллаж байна: http://localhost:${PORT}`);
      });
    })
    .catch((err) => {
      console.error('❌ MongoDB холбогдоход алдаа:', err.message);
      process.exit(1);
    });
}

module.exports = { app, connectDB };
