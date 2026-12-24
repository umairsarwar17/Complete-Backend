
const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload.middleware');


const {
    createPost,
    getAllPosts,
    getSinglePost,
    updatePost,
    deletePost
} = require('../controllers/post.controller');

// Create
router.post('/', upload.single('image'), createPost);

// Read
router.get('/', getAllPosts);
router.get('/:id', getSinglePost);

// Update
router.put('/:id', updatePost);

// Delete
router.delete('/:id', deletePost);

module.exports = router;
