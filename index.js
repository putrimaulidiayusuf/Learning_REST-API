const express = require('express');
const mysql = require('mysql');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'ziepoint' // Pastikan nama database sudah sesuai (tadi ada sebutan cbt_ziepoint)
});

db.connect(err => {
    if (err) {
        console.error("Gagal koneksi database:", err.message);
        return;
    }
    console.log("Database ZiePoint Terhubung!");
});

// --- API JENIS CATATAN ---

// 1. Ambil Data Berdasarkan Tipe (GET)
// Endpoint: http://localhost:3000/jenis_catatan/pelanggaran
app.get('/jenis_catatan/:tipe', (req, res) => {
    const { tipe } = req.params;
    const sql = "SELECT * FROM jenis_catatan WHERE tipe = ?";
    db.query(sql, [tipe], (err, results) => {
        if (err) return res.status(500).json({ status: "error", error: err });
        res.json(results);
    });
});

// 2. Tambah Data Baru (POST)
// Note: Sesuaikan endpoint agar konsisten dengan nama tabel
app.post('/jenis_catatan', (req, res) => {
    const { nama, deskripsi, tipe, poin } = req.body;
    const sql = "INSERT INTO jenis_catatan (nama, deskripsi, tipe, poin) VALUES (?, ?, ?, ?)";
    db.query(sql, [nama, deskripsi, tipe, poin], (err, result) => {
        if (err) return res.status(500).json({ message: "Gagal simpan", error: err });
        res.status(201).json({ message: "Data berhasil ditambahkan!", id: result.insertId });
    });
});

// 3. Update Data (PUT)
app.put('/jenis_catatan/:id', (req, res) => {
    const { id } = req.params;
    const { nama, deskripsi, tipe, poin } = req.body;
    const sql = "UPDATE jenis_catatan SET nama=?, deskripsi=?, tipe=?, poin=? WHERE id_jenis=?";
    db.query(sql, [nama, deskripsi, tipe, poin, id], (err, result) => {
        if (err) return res.status(500).json({ status: "error", error: err });
        res.json({ message: "Data berhasil diupdate!" });
    });
});

// 4. Hapus Data (DELETE)
app.delete('/jenis_catatan/:id', (req, res) => {
    const { id } = req.params;
    const sql = "DELETE FROM jenis_catatan WHERE id_jenis = ?";
    db.query(sql, [id], (err, result) => {
        if (err) return res.status(500).json({ status: "error", error: err });
        res.json({ message: "Data berhasil dihapus!" });
    });
});

// LISTEN HARUS DI PALING BAWAH
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`=========================================`);
    console.log(`Server ZiePoint API jalan di port ${PORT}`);
    console.log(`Silakan tes di: http://localhost:${PORT}/jenis_catatan/pelanggaran`);
    console.log(`=========================================`);
});