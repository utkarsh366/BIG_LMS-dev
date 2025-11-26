const express = require('express');
const router = express.Router();
const db = require('../db');
const auth = require('../middleware/authMiddleware');

// @route   GET api/users
// @desc    Get all users (Admin only)
// @access  Private/Admin
router.get('/', auth, async (req, res) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Access denied. Admins only.' });
    }

    try {
        const users = await db.query('SELECT id, name, email, role, created_at FROM users WHERE role = $1', ['user']);
        res.json(users.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   GET api/users/my-courses
// @desc    Get assigned courses for logged in user
// @access  Private
router.get('/my-courses', auth, async (req, res) => {
    try {
        const courses = await db.query(
            `SELECT c.id, c.title, c.description, c.scorm_path, e.progress, e.assigned_at 
       FROM courses c 
       JOIN enrollments e ON c.id = e.course_id 
       WHERE e.user_id = $1`,
            [req.user.id]
        );
        res.json(courses.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
