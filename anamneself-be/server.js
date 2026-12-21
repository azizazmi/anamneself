const express = require('express');
const cors = require('cors');
require('dotenv').config();

const diseaseRoutes = require('./src/routes/diseaseRoutes');
const anamnesisRoutes = require('./src/routes/anamnesisRoutes');
const authRoutes = require('./src/routes/authRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Quick health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'AnamneSelf API is running' });
});

app.use('/api/diseases', diseaseRoutes);
app.use('/api/anamnesis', anamnesisRoutes);
app.use('/api/auth', authRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});