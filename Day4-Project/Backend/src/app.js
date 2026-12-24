const express = require('express');
const cors = require('cors');
const postRoutes = require('./routes/post.routes');


const app = express();

// Middleware to parse JSON request bodies
app.use(express.json());
app.use(cors());
app.use('/api/posts', postRoutes);
// Test Route
app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Post App API is running'
    });
});

module.exports = app;