require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

// Fallback values if .env doesn't load
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/placement-portal';
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-here-change-in-production';
const PORT = process.env.PORT || 5000;

console.log('MONGO_URI:', MONGO_URI);
console.log('JWT_SECRET:', JWT_SECRET);
console.log('PORT:', PORT);

const app = express();
app.use(cors());
app.use(express.json());


connectDB(MONGO_URI);


// Set JWT_SECRET in process.env for routes
process.env.JWT_SECRET = JWT_SECRET;

// Root API route
app.get('/api', (req, res) => {
  res.json({ message: 'Placement Portal API is running!' });
});

app.use('/api/auth', require('./routes/auth'));
app.use('/api/companies', require('./routes/companies'));
app.use('/api/apply', require('./routes/apply'));


app.listen(PORT, ()=> console.log('Server running on '+PORT));