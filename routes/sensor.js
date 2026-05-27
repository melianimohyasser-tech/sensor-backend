const express = require('express');
const router = express.Router();
const db = require('../db/database');

// القيمة الحدية الافتراضية
let threshold = 25;

// استقبال قراءة من ESP32
router.post('/', (req, res) => {
  const { distance } = req.body;
  if (distance === undefined || isNaN(distance)) {
    return res.status(400).json({ error: 'invalid distance' });
  }
  const status = distance < threshold ? 'DANGER' : 'CLEAR';
  const stmt = db.prepare('INSERT INTO readings (distance, status) VALUES (?, ?)');
  const result = stmt.run(distance, status);
  res.json({ id: result.lastInsertRowid, distance, status, threshold });
});

// آخر قراءة
router.get('/latest', (req, res) => {
  const row = db.prepare('SELECT * FROM readings ORDER BY id DESC LIMIT 1').get();
  if (!row) return res.status(404).json({ error: 'no data' });
  res.json(row);
});

// سجل القراءات
router.get('/history', (req, res) => {
  const limit = parseInt(req.query.limit) || 50;
  const rows = db.prepare('SELECT * FROM readings ORDER BY id DESC LIMIT ?').all(limit);
  res.json(rows.reverse());
});

// قراءة القيمة الحدية
router.get('/threshold', (req, res) => {
  res.json({ threshold });
});

// تغيير القيمة الحدية
router.post('/threshold', (req, res) => {
  const { value } = req.body;
  if (!value || isNaN(value)) {
    return res.status(400).json({ error: 'invalid value' });
  }
  threshold = parseFloat(value);
  res.json({ threshold, message: 'updated' });
});

module.exports = router;