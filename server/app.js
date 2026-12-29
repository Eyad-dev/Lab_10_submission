const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const courseRouter = require('./routes/courseRouter');

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || '*' }));
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'Lab 10 Courses API',
    health: '/api/health',
    courses: '/api/courses',
  });
});

app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
  });
});

app.use('/api/courses', courseRouter);
app.use('/course', courseRouter);

module.exports = app;
