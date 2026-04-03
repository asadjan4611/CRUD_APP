const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const userModel = require('./models/user');

const app = express();
const PORT = 3000;  // Added PORT constant

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/CRUD")
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

app.get('/', (req, res) => {
  res.send('API is running');
});

app.post('/createuser', (req, res) => {  
    
   
   
    userModel.create(req.body)
    .then((result) => {
        console.log(result);
        res.status(201).json(result);  // Added proper status code
    })
    .catch((err) => {
        console.error(err);  // Changed to console.error
        res.status(500).json({ error: err.message });  // Better error response
    });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});