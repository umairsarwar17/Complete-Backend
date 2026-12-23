const mongoose = require('mongoose');
const dbURI = 'mongodb+srv://muhammadumair_db_user:biuleup6WyGvM2OY@backend-1.nidfegq.mongodb.net/second';
const connectDB = async () => {
  try {
    await mongoose.connect(dbURI, {});
    console.log('Connected to MongoDB');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
  }
};  

module.exports = connectDB;



