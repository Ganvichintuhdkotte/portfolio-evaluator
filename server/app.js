import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import profileRoutes from './routes/profileRoutes.js';

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // Allows server to accept JSON data

// Routes
// This connects the logic you have in routes/profileRoutes.js
app.use('/api/profile', profileRoutes);

// Database Connection
// Modified with 'family: 4' to handle hotspot connection issues
mongoose.connect(process.env.MONGODB_URI, {
    family: 4 
})
  .then(() => console.log('✅ Connected to MongoDB Atlas'))
  .catch((err) => {
    console.error('❌ MongoDB Connection Error:', err);
    console.log('💡 Tip: Ensure your IP is whitelisted (0.0.0.0/0) and you are using a stable network.');
  });

// Basic Route for Testing
app.get('/', (req, res) => {
  res.send('API is running...');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});