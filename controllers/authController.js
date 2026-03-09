const User = require('../models/User');
const bcrypt = require('bcryptjs');
const { validationResult } = require('express-validator');

// Show Register Page
const getRegister = (req, res) => {
    res.render('auth/register', { title: 'Register' });
};

// Handle Register Form
const postRegister = async (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.render('auth/register', {
            title: 'Register',
            errors: errors.array(),
            username: req.body.username,
            email: req.body.email
        });
    }

    try {
        const { username, email, password } = req.body;

        // Check if email already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.render('auth/register', {
                title: 'Register',
                errors: [{ msg: 'Email already registered' }],
                username,
                email
            });
        }

        // Encrypt password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create new user
        const user = new User({
            username,
            email,
            password: hashedPassword
        });

        await user.save();

        req.flash('success_msg', '✅ Registration successful! Please login.');
        res.redirect('/login');

    } catch (error) {
        console.log(error);
        res.render('auth/register', {
            title: 'Register',
            errors: [{ msg: 'Something went wrong. Try again.' }]
        });
    }
};

// Show Login Page
const getLogin = (req, res) => {
    res.render('auth/login', { title: 'Login' });
};

// Handle Login Form
const postLogin = async (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.render('auth/login', {
            title: 'Login',
            errors: errors.array(),
            email: req.body.email
        });
    }

    try {
        const { email, password } = req.body;

        // Find user by email
        const user = await User.findOne({ email });
        if (!user) {
            return res.render('auth/login', {
                title: 'Login',
                errors: [{ msg: 'Invalid email or password' }],
                email
            });
        }

        // Compare password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.render('auth/login', {
                title: 'Login',
                errors: [{ msg: 'Invalid email or password' }],
                email
            });
        }

        // Save user in session
        req.session.user = {
            id: user._id,
            username: user.username,
            email: user.email
        };

        req.flash('success_msg', `✅ Welcome back, ${user.username}!`);
        res.redirect('/dashboard');

    } catch (error) {
        console.log(error);
        res.render('auth/login', {
            title: 'Login',
            errors: [{ msg: 'Something went wrong. Try again.' }]
        });
    }
};

// Handle Logout
const logout = (req, res) => {
    req.session.destroy();
    res.redirect('/login');
};

module.exports = { getRegister, postRegister, getLogin, postLogin, logout };