require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const path = require('path');
const fs = require('fs');
const express = require('express');
const cors = require('cors');
const pool = require('./db');
const studentRoutes = require('./routes/students');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok', database: 'connected' });
  } catch (err) {
    res.status(500).json({ status: 'error', database: 'not connected', detail: err.code });
  }
});

app.use('/api/students', studentRoutes);
app.use('/api', (req, res) => res.status(404).json({ error: 'Route not found' }));

// In production, serve the built React app from the same server
const clientDist = path.join(__dirname, '../../client/dist');
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get('*', (req, res) => res.sendFile(path.join(clientDist, 'index.html')));
}

app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Invalid JSON body' });
  if (err.code === 'ER_DUP_ENTRY') {
    const field = /roll_no/.test(err.message) ? 'roll number' : /email/.test(err.message) ? 'email' : 'value';
    return res.status(409).json({ error: `A student with this ${field} already exists` });
  }
  console.error(err);
  res.status(500).json({ error: 'Something went wrong on the server' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  pool.initDb().then(() => console.log('Database ready')).catch((e) => console.error('Database connection failed:', e.code || e.message));
});
