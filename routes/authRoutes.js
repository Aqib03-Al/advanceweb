const express = require('express');
const router = express.Router();
const { check } = require('express-validator');
const { getRegister, postRegister, getLogin, postLogin, logout } = require('../controllers/authController');

// Validation rules for Register
const registerValidation = [
    check('username', 'Username is required').notEmpty(),
    check('username', 'Username must be at least 3 characters').isLength({ min: 3 }),
    check('email', 'Please enter a valid email').isEmail(),
    check('password', 'Password must be at least 6 characters').isLength({ min: 6 }),
    check('password2').custom((value, { req }) => {
        if (value !== req.body.password) {
            throw new Error('Passwords do not match');
        }
        return true;
    })
];

// Validation rules for Login
const loginValidation = [
    check('email', 'Please enter a valid email').isEmail(),
    check('password', 'Password is required').notEmpty()
];

// Routes
router.get('/register', getRegister);
router.post('/register', registerValidation, postRegister);

router.get('/login', getLogin);
router.post('/login', loginValidation, postLogin);

router.get('/logout', logout);

module.exports = router;