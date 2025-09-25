// Import the express and mongoose libraries
const express = require('express');
const mongoose = require('mongoose');

// Import our Todo model
const Todo = require('./models/Todo');

const app = express();
const port = 3000;

// Middleware to parse JSON request bodies
app.use(express.json());

const dbURI = "mongodb+srv://Navin:<db_password>@cluster0.1c733my.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

// Connect to the MongoDB database
mongoose.connect(dbURI)
  .then(() => {
    console.log('MongoDB is successfully connected! 🎉');
    
    // Once the connection is successful, start the server
    app.listen(port, () => {
      console.log(`Server is running at http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.error('Error connecting to MongoDB:', err);
  });

// --- API Endpoints ---

// GET all to-do items
app.get('/todos', async (req, res) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });
    res.json(todos);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST a new to-do item
app.post('/todos', async (req, res) => {
  const todo = new Todo({
    text: req.body.text,
  });

  try {
    const newTodo = await todo.save();
    res.status(201).json(newTodo);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// We'll keep a simple route to verify the server is running
app.get('/', (req, res) => {
  res.send('Hello from the backend!');
});