
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');
const cors = require('cors');

const productsRoutes = require('./routes/products/productsRoutes');

const app = express();

// CORS
app.use(cors({
  origin: ["http://localhost:5173", "https://medimaxwebsitenew.vercel.app", "https://medimaxpharmaceuticals.com"]

}));

// const allowedOrigins = [
//   "http://localhost:5173",
//   "https://medimaxwebsitenew.vercel.app",
//   "https://medimaxpharmaceuticals.com",
//   // "https://www.medimaxpharmaceuticals.com"
// ];

// app.use(cors({ origin: allowedOrigins }));

// Middlewares
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// Product API
app.use('/api/products', productsRoutes);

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


// var createError = require('http-errors');
// var express = require('express');
// var path = require('path');
// var cookieParser = require('cookie-parser');
// var logger = require('morgan');
// const cors = require("cors")
// var indexRouter = require('./routes/index');
// var usersRouter = require('./routes/users');
// const productsRoutes = require("./routes/products/productsRoutes")

// var app = express();

// // view engine setup
// app.set('views', path.join(__dirname, 'views'));
// app.set('view engine', 'jade');


// app.use(cors({
//   origin: "http://localhost:5173"
// }))
// app.use(logger('dev'));
// app.use(express.json());
// app.use(express.urlencoded({ extended: false }));
// app.use(cookieParser());
// app.use(express.static(path.join(__dirname, 'public')));

// app.use('/', indexRouter);
// app.use('/users', usersRouter);
// app.use("/api/products", productsRoutes)

// // catch 404 and forward to error handler
// app.use(function (req, res, next) {
//   next(createError(404));
// });

// // error handler
// app.use(function (err, req, res, next) {
//   // set locals, only providing error in development
//   res.locals.message = err.message;
//   res.locals.error = req.app.get('env') === 'development' ? err : {};

//   // render the error page
//   res.status(err.status || 500);
//   res.render('error');
// });

// module.exports = app;


