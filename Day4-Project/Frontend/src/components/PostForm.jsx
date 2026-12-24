
import { useState } from 'react';
import { createPost } from '../services/postService';

function PostForm() {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: '',
        tags: '',
        image: null
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value, files } = e.target;

        setFormData({
            ...formData,
            [name]: name === 'image' ? files[0] : value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.image) {
            alert('Please select an image');
            return;
        }

        try {
            setLoading(true);

            const data = new FormData();

            data.append('title', formData.title);
            data.append('description', formData.description);
            data.append('category', formData.category);

            // Convert comma-separated tags into an array
            const tagsArray = formData.tags
                .split(',')
                .map(tag => tag.trim())
                .filter(Boolean);

            data.append('tags', JSON.stringify(tagsArray));
            data.append('image', formData.image);

            const response = await createPost(data);

            alert('Post created successfully!');
            console.log(response);

            setFormData({
                title: '',
                description: '',
                category: '',
                tags: '',
                image: null
            });

            e.target.reset();

        } catch (error) {
            console.error('Post creation error:', error);
            alert('Post creation failed!');
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="post-form">
            <input
                type="text"
                name="title"
                placeholder="Post Title"
                value={formData.title}
                onChange={handleChange}
                required
            />

            <textarea
                name="description"
                placeholder="Description"
                value={formData.description}
                onChange={handleChange}
                required
            />

            <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
            >
                <option value="">Select Category</option>
                <option value="Technology">Technology</option>
                <option value="Education">Education</option>
                <option value="Business">Business</option>
                <option value="Entertainment">Entertainment</option>
                <option value="Other">Other</option>
            </select>

            <input
                type="text"
                name="tags"
                placeholder="Tags (e.g. React, Node, MongoDB)"
                value={formData.tags}
                onChange={handleChange}
            />

            <input
                type="file"
                name="image"
                accept="image/*"
                onChange={handleChange}
                required
            />

            <button type="submit" disabled={loading}>
                {loading ? 'Creating...' : 'Create Post'}
            </button>
        </form>
    );
}

export default PostForm;
