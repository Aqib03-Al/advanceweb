const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Title is required'],
        trim: true,
        minlength: [5, 'Title must be at least 5 characters']
    },
    content: {
        type: String,
        required: [true, 'Content is required']
    },
    image: {
        type: String,
        default: 'default.jpg'
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',        // relationship with User model
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Post', postSchema);