const express = require('express');
const router = express.Router();
const { isAuthenticated } = require('../middleware/authMiddleware');
const { validateImage } = require('../middleware/uploadMiddleware');
const {
    getDashboard,
    getAllPosts,
    getCreatePost,
    postCreatePost,
    getPost,
    getEditPost,
    postEditPost,
    deletePost
} = require('../controllers/postController');

// Home page - all posts
router.get('/', getAllPosts);

// Dashboard - protected route
router.get('/dashboard', isAuthenticated, getDashboard);

// Create post - protected routes
router.get('/post/create', isAuthenticated, getCreatePost);
router.post('/post/create', isAuthenticated, validateImage, postCreatePost);

// Single post
router.get('/post/:id', getPost);

// Edit post - protected routes
router.get('/post/edit/:id', isAuthenticated, getEditPost);
router.post('/post/edit/:id', isAuthenticated, validateImage, postEditPost);

// Delete post - protected route
router.post('/post/delete/:id', isAuthenticated, deletePost);

module.exports = router;