const validateProfile = (req, res, next) => {
    const { name, email, title, biography } = req.body;

    if (!name || !email || !title || !biography) {
        return res.status(400).json({
            error: "All fields are required",
            requiredFields: [
                "name",
                "email",
                "title",
                "biography"
            ]
        });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
        return res.status(400).json({
            error: "Invalid email format"
        });
    }

    if (
        typeof name !== 'string' ||
        typeof email !== 'string' ||
        typeof title !== 'string' ||
        typeof biography !== 'string'
    ) {
        return res.status(400).json({
            error: "All fields must be strings"
        });
    }

    next();
};

module.exports = validateProfile;