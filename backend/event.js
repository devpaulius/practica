const express = require('express');
const db = require('./db');
const router = express.Router();
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'secret_token';

// Middleware for user authentication
function authenticateToken(req, res, next) {
    const token = req.headers['authorization']?.split(' ')[1];
    if (!token) return res.sendStatus(401);

    jwt.verify(token, JWT_SECRET, (err, decoded) => {
        if (err) return res.sendStatus(403);

        db.query('SELECT id, role, is_blocked FROM user WHERE id = ?', [decoded.id], (err, results) => {
            if (err || results.length === 0) return res.sendStatus(403);
            if (results[0].is_blocked) return res.status(403).json({ message: 'Account is blocked.' });

            req.user = { id: results[0].id, role: results[0].role };
            next();
        });
    });
}

// Get approved events with optional filtering
router.get('/events', (req, res) => {
    const { category, date } = req.query;
    let sql = `
        SELECT e.*, IFNULL(ROUND(AVG(r.rating), 1), 0) AS average_rating, COUNT(r.id) AS rating_count
        FROM event e
        LEFT JOIN rating r ON e.id = r.event_id
        WHERE e.is_approved = 1
    `;
    const params = [];

    if (category) {
        sql += ' AND e.category_id = ?';
        params.push(category);
    }
    if (date) {
        sql += ' AND DATE(e.event_date) = ?';
        params.push(date);
    }

    sql += ' GROUP BY e.id';

    db.query(sql, params, (err, results) => {
        if (err) return res.sendStatus(500);
        res.json(results);
    });
});

// Get all events
router.get('/admin/events', authenticateToken, (req, res) => {
    if (req.user.role !== 'admin') return res.sendStatus(403);
    db.query('SELECT * FROM event', (err, results) => {
        if (err) return res.sendStatus(500);
        res.json(results);
    });
});

// Get own events
router.get('/myevents', authenticateToken, (req, res) => {
    db.query('SELECT * FROM event WHERE user_id = ?', [req.user.id], (err, results) => {
        if (err) return res.sendStatus(500);
        res.json(results);
    });
});

// Create new event (awaits admin approval)
router.post('/events', authenticateToken, (req, res) => {
    const { title, description, event_date, location, category_id, image_url } = req.body;
    if (!title || !event_date || !location || !category_id) return res.status(400).json({ message: 'Missing required fields.' });

    db.query(
        'INSERT INTO event (title, description, event_date, location, category_id, image_url, user_id, is_approved) VALUES (?, ?, ?, ?, ?, ?, ?, 0)',
        [title, description, event_date, location, category_id, image_url, req.user.id],
        (err) => {
            if (err) return res.sendStatus(500);
            res.status(201).json({ message: 'Event created, awaiting approval.' });
        }
    );
});

// Update own event or any event (admin)
router.put('/events/:id', authenticateToken, (req, res) => {
    const { title, description, event_date, location, category_id, image_url } = req.body;
    const eventId = req.params.id;

    const query = req.user.role === 'admin'
        ? 'UPDATE event SET title=?, description=?, event_date=?, location=?, category_id=?, image_url=? WHERE id=?'
        : 'UPDATE event SET title=?, description=?, event_date=?, location=?, category_id=?, image_url=? WHERE id=? AND user_id=?';

    const params = req.user.role === 'admin'
        ? [title, description, event_date, location, category_id, image_url, eventId]
        : [title, description, event_date, location, category_id, image_url, eventId, req.user.id];

    db.query(query, params, (err, result) => {
        if (err) return res.sendStatus(500);
        if (result.affectedRows === 0) return res.sendStatus(403);
        res.json({ message: 'Event updated successfully.' });
    });
});

// Delete own event or any event (admin)
router.delete('/events/:id', authenticateToken, (req, res) => {
    const eventId = req.params.id;
    const query = req.user.role === 'admin'
        ? 'DELETE FROM event WHERE id=?'
        : 'DELETE FROM event WHERE id=? AND user_id=?';
    const params = req.user.role === 'admin' ? [eventId] : [eventId, req.user.id];

    db.query(query, params, (err, result) => {
        if (err) return res.sendStatus(500);
        if (result.affectedRows === 0) return res.sendStatus(403);
        res.json({ message: 'Event deleted successfully.' });
    });
});

// Approve event
router.put('/admin/events/:id/approve', authenticateToken, (req, res) => {
    if (req.user.role !== 'admin') return res.sendStatus(403);
    db.query('UPDATE event SET is_approved = 1 WHERE id = ?', [req.params.id], (err) => {
        if (err) return res.sendStatus(500);
        res.json({ message: 'Event approved.' });
    });
});

// Reject event
router.delete('/admin/events/:id/reject', authenticateToken, (req, res) => {
    if (req.user.role !== 'admin') return res.sendStatus(403);
    db.query('DELETE FROM event WHERE id = ?', [req.params.id], (err, result) => {
        if (err) return res.sendStatus(500);
        if (result.affectedRows === 0) return res.status(404).json({ message: 'Event not found.' });
        res.json({ message: 'Event rejected and deleted.' });
    });
});

// Rate an event (1-5)
router.post('/events/:id/rate', authenticateToken, (req, res) => {
    const { rating } = req.body;
    if (!rating || rating < 1 || rating > 5) return res.status(400).json({ message: 'Rating must be between 1 and 5.' });

    db.query(
        'INSERT INTO rating (event_id, user_id, rating) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE rating = VALUES(rating)',
        [req.params.id, req.user.id, rating],
        (err) => {
            if (err) return res.sendStatus(500);
            res.json({ message: 'Rating submitted.' });
        }
    );
});

module.exports = router;