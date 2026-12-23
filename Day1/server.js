// server.js
const express = require('express');
// Import the app from src/app.js
const app = require('./Day1/node_modules/src/app');
// Use express.json() middleware to parse JSON request bodies
app.use(express.json()); 
// to create a note 
const notes = [];
app.post('/notes', (req, res) => {
    const note = req.body;
    console.log(note);
    notes.push(note);
    res.status(201).json({ message: 'Note created successfully' });
});
// to get all notes
app.get ('/notes', (req, res) => {
    res.status(200).json({message: 'see. all notes', notes});
});
// TO delete a node
app.delete('/notes/:id', (req, res) => {
    const noteId = req.params.id;
    delete notes[noteId];
        res.status(200).json({ message: 'Note deleted successfully' });
});
// to update a note
app.patch('/notes/:id', (req, res) => {
    const noteId = req.params.id;
    const description = req.body.description;
    notes[noteId].description = description;
    res.status(200).json({ message: 'Note updated successfully' });
}); 
 
// Start the server and listen on port 3000
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
