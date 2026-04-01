const express = require('express');
const router = express.Router();
const { addSchool, listSchools } = require('../controllers/schoolController');
const { validateAddSchool, validateListSchools } = require('../middleware/validation');

/**
 * @route   POST /addSchool
 * @desc    Add a new school
 * @access  Public
 */
router.post('/addSchool', validateAddSchool, addSchool);

/**
 * @route   GET /listSchools
 * @desc    Get all schools sorted by proximity to user's location
 * @access  Public
 */
router.get('/listSchools', validateListSchools, listSchools);

module.exports = router;
