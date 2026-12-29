const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');
const cors = require('cors');

const productsRoutes = require('./routes/products/productsRoutes');
const enquiryRoute = require("./routes/enquiry/enquiryRoutes")

const app = express();

// CORS
app.use(cors({
  origin: ["http://localhost:5173", "https://medimaxwebsitenew.vercel.app", "https://medimaxpharmaceuticals.com"]

}));

// Middlewares
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// Product API
app.use('/api/products', productsRoutes);
app.use('/api/enquire', enquiryRoute)

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Error Handler
app.use((err, req, res, next) => {
  console.error(err);

  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
});

module.exports = app;

