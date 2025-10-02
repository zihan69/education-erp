const express = require('express');
const cors = require('cors');
require('dotenv').config();
const db = require('./db'); // ডেটাবেস কানেকশন

const app = express();
const PORT = process.env.PORT || 5000;

// মিডলওয়্যার
app.use(cors());
app.use(express.json()); // JSON ডেটা পার্স করার জন্য

// রুট হ্যান্ডলিং
app.get('/', (req, res) => {
    res.send('Education ERP Backend Running!');
});

// স্টুডেন্ট ম্যানেজমেন্ট API রুট
const studentRoutes = require('./routes/studentRoutes');
app.use('/api/students', studentRoutes);

// সার্ভার স্টার্ট
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});