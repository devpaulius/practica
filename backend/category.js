const express = require('express');
const db = require('./db');
const router = express.Router();
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'secret_token';

// Authentication middleware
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

// Get all categories
router.get('/categories', (req, res) => {
    db.query('SELECT * FROM category', (err, results) => {
        if (err) return res.sendStatus(500);
        res.json(results);
    });
});

// Create new category
router.post('/admin/categories', authenticateToken, (req, res) => {
    if (req.user.role !== 'admin') return res.sendStatus(403);
    const { name } = req.body;
    if (!name) return res.status(400).json({ message: 'Category name is required.' });

    db.query('INSERT INTO category (name) VALUES (?)', [name], (err) => {
        if (err) return res.sendStatus(500);
        res.status(201).json({ message: 'Category created.' });
    });
});

// Update category
router.put('/admin/categories/:id', authenticateToken, (req, res) => {
    if (req.user.role !== 'admin') return res.sendStatus(403);
    const { name } = req.body;
    if (!name) return res.status(400).json({ message: 'Category name is required.' });

    db.query('UPDATE category SET name = ? WHERE id = ?', [name, req.params.id], (err) => {
        if (err) return res.sendStatus(500);
        res.json({ message: 'Category updated.' });
    });
});

// Delete category
router.delete('/admin/categories/:id', authenticateToken, (req, res) => {
    if (req.user.role !== 'admin') return res.sendStatus(403);

    db.query('DELETE FROM category WHERE id = ?', [req.params.id], (err) => {
        if (err) return res.sendStatus(500);
        res.json({ message: 'Category deleted.' });
    });
});

module.exports = router;