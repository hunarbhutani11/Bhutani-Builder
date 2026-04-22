require('dotenv').config();
const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const contactRoutes = require('./routes/contactRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Setup Database Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/bhutani_builder')
.then(() => console.log('Connected to MongoDB successfully'))
.catch(err => console.error('Error connecting to MongoDB:', err));

// Setup View Engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Load Routes
app.use('/', contactRoutes);

// 404 Handler
app.use((req, res) => {
    res.status(404).render('home', { activePage: 'home' }); // Fallback to home for now
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
