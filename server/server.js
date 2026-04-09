const express = require('express');
const cors = require('cors');
const { Client } = require('pg');
const app = express();
const port = 3000;

// Middleware untuk parsing JSON dan CORS
app.use(express.json());
app.use(cors());

// Koneksi ke database PostgreSQL
const client = new Client({
  user: 'postgres',          // Ganti dengan username PostgreSQL
  host: 'localhost',
  database: 'tabungan_siswa',       // Ganti dengan nama database yang digunakan
  password: 'ramadhani6',  // Ganti dengan password PostgreSQL
  port: 5432,
});

client.connect();

// Endpoint untuk pemasukan
app.post('/pemasukan', async (req, res) => {
  const { jumlah_masuk, keterangan } = req.body;
  await client.query(
    'INSERT INTO pemasukan (jumlah_masuk, keterangan) VALUES ($1, $2)',
    [jumlah_masuk, keterangan]
  );
  res.send('pemasukan added');
});

// Endpoint untuk pengeluaran
app.post('/pengeluaran', async (req, res) => {
  const { jumlah_keluar, keterangan } = req.body;
  await client.query(
    'INSERT INTO pengeluaran (jumlah_keluar, keterangan) VALUES ($1, $2)',
    [jumlah_keluar, keterangan]
  );
  res.send('pengeluaran added');
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});