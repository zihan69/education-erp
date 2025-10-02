const express = require('express');
const router = express.Router();
const db = require('../db');

// API: সকল ছাত্রের তালিকা দেখান
router.get('/', (req, res) => {
    const query = 'SELECT * FROM Students';
    
    db.query(query, (err, results) => {
        if (err) {
            console.error('Error fetching students:', err);
            return res.status(500).json({ error: 'Failed to fetch students' });
        }
        res.status(200).json(results);
    });
});

// এখানে নতুন ছাত্র যোগ করার (POST), আপডেট করার (PUT) রুট থাকবে...

module.exports = router;