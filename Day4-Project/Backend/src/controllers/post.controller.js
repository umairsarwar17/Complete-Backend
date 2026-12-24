
const Post = require('../models/post.model');
const uploadToCloudinary = require('../utils/uploadToCloudinary');

// 1. Create Post
const createPost = async (req, res) => {
    try {
        // Image validation
        if (!req.file) {
            return res.status(400).json({
                message: 'Please upload an image'
            });
        }

        // Convert tags JSON string into array
        const tags = req.body.tags
            ? JSON.parse(req.body.tags)
            : [];

        // Upload image to Cloudinary
        const result = await uploadToCloudinary(req.file.buffer);

        // Save post in MongoDB
        const post = await Post.create({
            ...req.body,
            tags,
            image: result.secure_url
        });

        res.status(201).json({
            message: 'Post created successfully',
            data: post
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// 2. Get All Posts
const getAllPosts = async (req, res) => {
    try {
        const posts = await Post.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            data: posts
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// 3. Get Single Post
const getSinglePost = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                success: false,
                message: 'Post not found'
            });
        }

        res.status(200).json({
            success: true,
            data: post
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// 4. Update Post
const updatePost = async (req, res) => {
    try {
        const post = await Post.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!post) {
            return res.status(404).json({
                success: false,
                message: 'Post not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Post updated successfully',
            data: post
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// 5. Delete Post
const deletePost = async (req, res) => {
    try {
        const post = await Post.findByIdAndDelete(req.params.id);

        if (!post) {
            return res.status(404).json({
                success: false,
                message: 'Post not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Post deleted successfully'
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    createPost,
    getAllPosts,
    getSinglePost,
    updatePost,
    deletePost
};
