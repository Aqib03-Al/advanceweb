// Validate uploaded image files
const validateImage = (req, res, next) => {
    // If no image uploaded, skip validation
    if (!req.files || !req.files.image) {
        return next();
    }

    const image = req.files.image;
    const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/webp'];
    const maxSize = 2 * 1024 * 1024; // 2MB

    // Check file type
    if (!allowedTypes.includes(image.mimetype)) {
        req.flash('error_msg', '❌ Only JPG, PNG, or WEBP images are allowed');
        return res.redirect('back');
    }

    // Check file size
    if (image.size > maxSize) {
        req.flash('error_msg', '❌ Image size must be less than 2MB');
        return res.redirect('back');
    }

    next(); // image is valid, continue
};

module.exports = { validateImage };