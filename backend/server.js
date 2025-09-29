// server.js

require('dotenv').config(); // <-- MOVE THIS TO THE TOP

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI, { // This will now have the correct value
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const connection = mongoose.connection;
connection.once('open', () => {
  console.log('MongoDB database connection established successfully');
});

// Routes
const techniciansRouter = require('./routes/technicians');
const bookingsRouter = require('./routes/bookings');
const reviewsRouter = require('./routes/reviews');
const authRouter = require('./routes/auth');

app.use('/api/technicians', techniciansRouter);
app.use('/api/bookings', bookingsRouter);
app.use('/api/reviews', reviewsRouter);
app.use('/api/auth', authRouter);

app.listen(PORT, () => {
  console.log(`Server is running on port: ${PORT}`);
});