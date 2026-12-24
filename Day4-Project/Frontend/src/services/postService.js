import axios from 'axios';

const API_URL = 'http://localhost:3000/api/posts';

export const createPost = async (formData) => {
    const response = await axios.post(API_URL, formData);
    return response.data;
};

export const getAllPosts = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};