const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

// Middleware
app.use(cors()); // supaya React bisa akses API ini
app.use(express.json()); // supaya bisa baca JSON body

// Route sederhana
app.get('/api/hello', (req, res) => {
  res.json({ message: 'Halo dari Express!' });
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
