const express = require('express');
const router = express.Router();
const db = require('./db');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const JWT_SECRET = process.env.JWT_SECRET || 'secret_token';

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

router.get('/admin/users', authenticateToken, (req, res) => {
    if (req.user.role !== 'admin') return res.sendStatus(403);

    db.query('SELECT id, username, email, role, is_blocked FROM user', (err, results) => {
        if (err) return res.sendStatus(500);
        res.json(results);
    });
});

router.put('/admin/users/:id/block', authenticateToken, (req, res) => {
    if (req.user.role !== 'admin') return res.sendStatus(403);

    const { is_blocked } = req.body;
    db.query('UPDATE user SET is_blocked = ? WHERE id = ?', [is_blocked, req.params.id], (err) => {
        if (err) return res.sendStatus(500);
        res.json({ message: 'User status updated.' });
    });
});

router.get('/me', authenticateToken, (req, res) => {
    db.query('SELECT id, username, email, role FROM user WHERE id = ?', [req.user.id], (err, results) => {
        if (err || results.length === 0) return res.sendStatus(500);
        res.json(results[0]);
    });
});

router.put('/me/password', authenticateToken, async (req, res) => {
    const newPassword = req.body.newPassword || req.body.password;

    if (!newPassword || newPassword.length < 6) {
        return res.status(400).json({ message: 'New password is required and must be at least 6 characters long.' });
    }

    try {
        const hashedPassword = await bcrypt.hash(newPassword, 10);
        db.query('UPDATE user SET password = ? WHERE id = ?', [hashedPassword, req.user.id], (err) => {
            if (err) return res.sendStatus(500);
            res.json({ message: 'Password updated successfully.' });
        });
    } catch (err) {
        res.sendStatus(500);
    }
});

module.exports = router;