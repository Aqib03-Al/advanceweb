const Post = require('../models/Post');
const path = require('path');

// Show Dashboard - All posts by logged in user
const getDashboard = async (req, res) => {
    try {
        const posts = await Post.find({ author: req.session.user.id })
            .populate('author', 'username email')
            .sort({ createdAt: -1 });

        res.render('posts/index', {
            title: 'Dashboard',
            posts
        });
    } catch (error) {
        console.log(error);
        req.flash('error_msg', 'Something went wrong');
        res.redirect('/');
    }
};

// Show All Posts (Home Page)
const getAllPosts = async (req, res) => {
    try {
        const posts = await Post.find()
            .populate('author', 'username')
            .sort({ createdAt: -1 });

        res.render('posts/home', {
            title: 'BlogWeb - Home',
            posts
        });
    } catch (error) {
        console.log(error);
        res.redirect('/');
    }
};

// Show Create Post Page
const getCreatePost = (req, res) => {
    res.render('posts/create', { title: 'Create Post' });
};

// Handle Create Post Form
const postCreatePost = async (req, res) => {
    try {
        const { title, content } = req.body;
        let imageName = 'default.jpg';

        // Handle image upload
        if (req.files && req.files.image) {
            const image = req.files.image;
            imageName = Date.now() + path.extname(image.name);
            const uploadPath = path.join(__dirname, '../public/uploads/', imageName);
            await image.mv(uploadPath);
        }

        // Create new post
        const post = new Post({
            title,
            content,
            image: imageName,
            author: req.session.user.id
        });

        await post.save();

        req.flash('success_msg', '✅ Post created successfully!');
        res.redirect('/dashboard');

    } catch (error) {
        console.log(error);
        req.flash('error_msg', '❌ Something went wrong');
        res.redirect('/post/create');
    }
};

// Show Single Post
const getPost = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id)
            .populate('author', 'username email');

        if (!post) {
            req.flash('error_msg', 'Post not found');
            return res.redirect('/');
        }

        res.render('posts/show', { title: post.title, post });

    } catch (error) {
        console.log(error);
        res.redirect('/');
    }
};

// Show Edit Post Page
const getEditPost = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);

        // Make sure only author can edit
        if (post.author.toString() !== req.session.user.id) {
            req.flash('error_msg', '❌ Not authorized');
            return res.redirect('/dashboard');
        }

        res.render('posts/edit', { title: 'Edit Post', post });

    } catch (error) {
        console.log(error);
        res.redirect('/dashboard');
    }
};

// Handle Edit Post Form
const postEditPost = async (req, res) => {
    try {
        const { title, content } = req.body;
        const post = await Post.findById(req.params.id);

        // Make sure only author can edit
        if (post.author.toString() !== req.session.user.id) {
            req.flash('error_msg', '❌ Not authorized');
            return res.redirect('/dashboard');
        }

        let imageName = post.image;

        // Handle new image upload
        if (req.files && req.files.image) {
            const image = req.files.image;
            imageName = Date.now() + path.extname(image.name);
            const uploadPath = path.join(__dirname, '../public/uploads/', imageName);
            await image.mv(uploadPath);
        }

        // Update post
        await Post.findByIdAndUpdate(req.params.id, {
            title,
            content,
            image: imageName
        });

        req.flash('success_msg', '✅ Post updated successfully!');
        res.redirect('/dashboard');

    } catch (error) {
        console.log(error);
        res.redirect('/dashboard');
    }
};

// Handle Delete Post
const deletePost = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);

        // Make sure only author can delete
        if (post.author.toString() !== req.session.user.id) {
            req.flash('error_msg', '❌ Not authorized');
            return res.redirect('/dashboard');
        }

        await Post.findByIdAndDelete(req.params.id);

        req.flash('success_msg', '✅ Post deleted successfully!');
        res.redirect('/dashboard');

    } catch (error) {
        console.log(error);
        res.redirect('/dashboard');
    }
};

module.exports = {
    getDashboard,
    getAllPosts,
    getCreatePost,
    postCreatePost,
    getPost,
    getEditPost,
    postEditPost,
    deletePost
};