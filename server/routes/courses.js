const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const db = require('../db');
const auth = require('../middleware/authMiddleware');

// Set up storage engine
const storage = multer.diskStorage({
    destination: './uploads/',
    filename: function (req, file, cb) {
        cb(null, file.fieldname + '-' + Date.now() + path.extname(file.originalname));
    }
});

// Init upload
const upload = multer({
    storage: storage,
    fileFilter: function (req, file, cb) {
        checkFileType(file, cb);
    }
}).single('scormPackage');

// Check file type
function checkFileType(file, cb) {
    // Allowed ext
    const filetypes = /zip|rar|7z/;
    // Check ext
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    // Check mime
    const mimetype = filetypes.test(file.mimetype) || file.mimetype === 'application/x-zip-compressed' || file.mimetype === 'application/zip';

    if (mimetype && extname) {
        return cb(null, true);
    } else {
        cb('Error: Archives Only!');
    }
}

// @route   POST api/courses/upload
// @desc    Upload a course (Admin only)
// @access  Private/Admin
router.post('/upload', auth, (req, res) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Access denied. Admins only.' });
    }

    upload(req, res, async (err) => {
        if (err) {
            return res.status(400).json({ message: err });
        } else {
            if (req.file == undefined) {
                return res.status(400).json({ message: 'No file selected!' });
            } else {
                const { title, description } = req.body;
                const scormPath = req.file.path;

                try {
                    const newCourse = await db.query(
                        'INSERT INTO courses (title, description, scorm_path, created_by) VALUES ($1, $2, $3, $4) RETURNING *',
                        [title, description, scormPath, req.user.id]
                    );
                    res.json({ message: 'File Uploaded!', course: newCourse.rows[0] });
                } catch (dbErr) {
                    console.error(dbErr.message);
                    res.status(500).send('Server Error');
                }
            }
        }
    });
});

// @route   GET api/courses
// @desc    Get all courses
// @access  Private
router.get('/', auth, async (req, res) => {
    try {
        const courses = await db.query('SELECT * FROM courses ORDER BY created_at DESC');
        res.json(courses.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   GET api/courses/:id
// @desc    Get single course by ID
// @access  Private
router.get('/:id', auth, async (req, res) => {
    try {
        const { id } = req.params;
        const course = await db.query('SELECT * FROM courses WHERE id = $1', [id]);

        if (course.rows.length === 0) {
            return res.status(404).json({ message: 'Course not found' });
        }

        res.json(course.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   POST api/courses/assign
// @desc    Assign course to user (Admin only)
// @access  Private/Admin
router.post('/assign', auth, async (req, res) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Access denied. Admins only.' });
    }

    const { userId, courseId } = req.body;

    try {
        const newEnrollment = await db.query(
            'INSERT INTO enrollments (user_id, course_id, assigned_by) VALUES ($1, $2, $3) RETURNING *',
            [userId, courseId, req.user.id]
        );
        res.json(newEnrollment.rows[0]);
    } catch (err) {
        console.error(err.message);
        if (err.code === '23505') { // Unique violation
            return res.status(400).json({ message: 'User already assigned to this course' });
        }
        res.status(500).send('Server Error');
    }
});

module.exports = router;
