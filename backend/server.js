const express = require('express');
const cors = require('cors');
const db = require('./db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const app = express();
app.use(cors());
app.use(express.json()); // Enables parsing JSON request bodies
app.use(express.urlencoded({ extended: true })); // Enables parsing form-data and urlencoded

const JWT_SECRET = 'slaptas_tokenas'; // Recommended to use .env for security

// Test endpoint to check if the server is running
app.get('/api/ping', (req, res) => {
    res.send('Pong!');
});

// Endpoint to get all approved events
app.get('/api/events', (req, res) => {
    db.query('SELECT * FROM event WHERE is_approved = 1', (err, results) => {
        if (err) {
            console.error('Database error:', err);
            return res.sendStatus(500);
        }
        res.json(results);
    });
});

// Register new user
app.post('/api/register', async (req, res) => {
    console.log('Received body:', req.body);
    const { username, password, email } = req.body;

    if (!username || !password || !email) {
        return res.status(400).json({ message: 'All fields are required.' });
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        db.query('INSERT INTO user (username, password, email) VALUES (?, ?, ?)',
            [username, hashedPassword, email], (err, result) => {
                if (err) {
                    console.error('Database error:', err);
                    return res.sendStatus(500);
                }
                res.status(201).json({ message: 'User registered successfully.' });
            });
    } catch (err) {
        console.error('Hashing error:', err);
        res.sendStatus(500);
    }
});

// Login endpoint
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ message: 'Username and password are required.' });
    }

    db.query('SELECT * FROM user WHERE username = ?', [username], async (err, results) => {
        if (err) {
            console.error('Database error:', err);
            return res.sendStatus(500);
        }
        if (results.length === 0) {
            return res.status(401).json({ message: 'Invalid credentials.' });
        }

        const user = results[0];
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials.' });
        }

        const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '1h' });
        res.json({ message: 'Login successful.', token });
    });
});

const PORT = 3001;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
