const Profile = require('../models/profileModel');

// GET /api/profiles
const getAllProfiles = (req, res) => {
    const profiles = Profile.getAllProfiles();
    res.status(200).json(profiles);
};

// GET /api/profiles/:id
const getProfileById = (req, res) => {
    const id = parseInt(req.params.id);
    const profile = Profile.getProfileById(id);

    if (!profile) {
        return res.status(404).json({
            error: "Profile not found"
        });
    }

    res.status(200).json(profile);
};

// POST /api/profiles
const createProfile = (req, res) => {
    const newProfile = Profile.createProfile(req.body);

    res.status(201).json(newProfile);
};

// PUT /api/profiles/:id
const updateProfile = (req, res) => {
    const id = parseInt(req.params.id);
    const updatedProfile = Profile.updateProfile(id, req.body);

    if (!updatedProfile) {
        return res.status(404).json({
            error: "Profile not found"
        });
    }

    res.status(200).json(updatedProfile);
};

// DELETE /api/profiles/:id
const deleteProfile = (req, res) => {
    const id = parseInt(req.params.id);
    const deletedProfile = Profile.deleteProfile(id);

    if (!deletedProfile) {
        return res.status(404).json({
            error: "Profile not found"
        });
    }

    res.status(200).json(deletedProfile);
};

module.exports = {
    getAllProfiles,
    getProfileById,
    createProfile,
    updateProfile,
    deleteProfile
};