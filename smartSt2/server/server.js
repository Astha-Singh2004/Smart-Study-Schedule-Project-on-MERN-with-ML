const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const { initModel } = require('./services/mlService');

dotenv.config();

const startServer = async () => {
  try {
    await connectDB();
    console.log(' MongoDB connected');
    await initModel();
    console.log('ML model initialized');
    const app = express();
    app.use(
      cors({
        origin: ['http://localhost:5173', 'http://localhost:3000'],
        credentials: true,
      })
    );
    app.use(express.json());
    app.use('/api/auth', require('./routes/authRoutes'));
    app.use('/api/subjects', require('./routes/subjectRoutes'));
    app.use('/api/schedules', require('./routes/scheduleRoutes'));
    const dashboardRoutes = require('./routes/dashboardRoutes');
    app.use('/api', dashboardRoutes);
    const adminAuthRoutes = require('./routes/adminAuth');
    app.use('/api/admin', adminAuthRoutes);
    const adminRoutes = require('./routes/adminRoutes');
    app.use('/api/admin', adminRoutes); 
    
    app.get('/', (req, res) => res.send('API is running...'));
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(` Server running at http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error(' Server startup error:', err.message);
    process.exit(1);
  }
};

startServer();
