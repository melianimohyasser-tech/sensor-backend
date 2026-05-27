const express = require('express');
const cors = require('cors');
require('dotenv').config();

const sensorRoutes = require('./routes/sensor');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
  origin: '*'
}));
app.use(express.json());
app.use('/api/sensor', sensorRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Server running', status: 'OK' });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://localhost:${PORT}`);
});