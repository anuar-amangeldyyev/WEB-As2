const express = require('express');
const router = express.Router();
const profileController = require('../controllers/profileController');
const validateProfile = require('../middleware/validateProfile');

// GET all profiles
router.get('/', profileController.getAllProfiles);

// GET profile by ID
router.get('/:id', profileController.getProfileById);

// CREATE profile
router.post('/', validateProfile, profileController.createProfile);

// UPDATE profile
router.put('/:id', validateProfile, profileController.updateProfile);

// DELETE profile
router.delete('/:id', profileController.deleteProfile);

module.exports = router;