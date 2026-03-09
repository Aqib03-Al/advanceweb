// Protect routes - only logged in users can access
const isAuthenticated = (req, res, next) => {
    if (req.session.user) {
        next(); // user is logged in, continue
    } else {
        req.flash('error_msg', 'Please login to access this page');
        res.redirect('/login');
    }
};

module.exports = { isAuthenticated };