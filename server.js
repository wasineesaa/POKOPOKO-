const express = require('express');
const mongoose = require('mongoose');
const Transaction = require('./models/Transaction');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/pokopoko';

app.use(express.json());
app.use(express.static('public'));

app.get('/api/transactions', async (req, res) => {
  try {
    const list = await Transaction.find().sort({ date: -1, createdAt: -1 });
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: 'โหลดข้อมูลไม่สำเร็จ' });
  }
});

app.get('/api/transactions/:id', async (req, res) => {
  try {
    const item = await Transaction.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'ไม่พบรายการ' });
    res.json(item);
  } catch (err) {
    res.status(400).json({ message: 'รหัสรายการไม่ถูกต้อง' });
  }
});

app.post('/api/transactions', async (req, res) => {
  try {
    const created = await Transaction.create(req.body);
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.put('/api/transactions/:id', async (req, res) => {
  try {
    const updated = await Transaction.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ message: 'ไม่พบรายการ' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.delete('/api/transactions/:id', async (req, res) => {
  try {
    const deleted = await Transaction.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'ไม่พบรายการ' });
    res.json({ message: 'ลบรายการสำเร็จ' });
  } catch (err) {
    res.status(400).json({ message: 'ลบรายการไม่สำเร็จ' });
  }
});

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`POKOPOKO running at http://localhost:${PORT}`));
  })
  .catch((err) => console.error('MongoDB connection error:', err));
