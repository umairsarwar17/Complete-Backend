const express = require('express');
const note= require('./db/models/note.model');
const app = express();
app.use(express.json());    


app.get('/notes', async (req, res) => {
    try {
        const notes = await note.find();
        res.json(notes);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

app.post('/notes', async (req, res) => {
    const newNote = new note({
        title: req.body.title,
        description: req.body.description,
    });

    try {
        const savedNote = await newNote.save();
        res.status(201).json(savedNote);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});         

module.exports = app;
