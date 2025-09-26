const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.use('/api/products', require('./routes/products'));
app.use('/api/posts', require('./routes/posts'));

app.get('/api/health', (req, res) => {
  res.json({ message: 'Music Shop API is running!', timestamp: new Date().toISOString(), status: 'healthy' });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Qualcosa è andato storto!', success: false });
});

app.use('*', (req, res) => {
  res.status(404).json({ error: 'Endpoint non trovato', success: false });
});

app.listen(PORT, () => {
  console.log(`🎵 Music Shop API server running on port ${PORT}`);
});
