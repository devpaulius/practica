const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

// Test endpoint to check if the server is running
app.get('/api/ping', (req, res) => {
    res.send('Pong!');
});

// Endpoint to get all approved events
app.get('/api/events', (req, res) => {
    db.query('SELECT * FROM event WHERE is_approved = 1', (err, results) => {
        if (err) {
            console.error('Database error:', err);
            return res.sendStatus(500); // Internal Server Error
        }
        res.json(results); // Return approved events as JSON
    });
});

const PORT = 3001;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
