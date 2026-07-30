require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Database Connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/af-salon')
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.error('MongoDB connection error:', err));

// Routes Configuration will go here
// app.use('/api/auth', require('./routes/auth'));
// app.use('/api/services', require('./routes/services'));
// app.use('/api/appointments', require('./routes/appointments'));

// Basic route
app.get('/', (req, res) => {
  res.send('AF Salon API is running...');
});

// Status route for frontend connection test
app.get('/api/status', (req, res) => {
  res.json({ status: 'success', message: 'Backend connected successfully!', timestamp: new Date() });
});

// Start Server locally if not running on Vercel
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

// Export for Vercel Serverless Function
module.exports = app;
