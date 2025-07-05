const express = require('express');
const cors = require('cors');
const db = require('./db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userRoutes = require('./user');
const eventRoutes = require('./event');
const categoryRoutes = require('./category');

const app = express();
app.use(cors());
app.use(express.json());

const JWT_SECRET = process.env.JWT_SECRET || 'secret_token';

app.get('/api/ping', (req, res) => res.send('Pong!'));
app.use('/api', userRoutes);
app.use('/api', eventRoutes);
app.use('/api', categoryRoutes);

app.post('/api/register', async (req, res) => {
    const { username, password, email } = req.body;
    if (!username || !password || !email) return res.status(400).json({ message: 'All fields are required.' });

    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        db.query('INSERT INTO user (username, password, email) VALUES (?, ?, ?)', [username, hashedPassword, email], (err) => {
            if (err) return res.status(500).json({ message: 'Database error.' });
            res.status(201).json({ message: 'User registered successfully.' });
        });
    } catch {
        res.status(500).json({ message: 'Unexpected server error.' });
    }
});

app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ message: 'Username and password are required.' });

    db.query('SELECT * FROM user WHERE username = ?', [username], async (err, results) => {
        if (err) return res.status(500).json({ message: 'Database error.' });
        if (results.length === 0) return res.status(401).json({ message: 'Invalid credentials.' });

        const user = results[0];
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) return res.status(401).json({ message: 'Invalid credentials.' });

        const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '1h' });
        res.json({ message: 'Login successful.', token, role: user.role });
    });
});

const PORT = 3001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));