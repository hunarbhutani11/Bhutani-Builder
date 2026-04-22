const express = require('express');
const router = express.Router();
const Contact = require('../models/contactModel');

// GET routes for rendering pages
router.get('/', (req, res) => {
    res.render('home', { activePage: 'home' });
});

router.get('/services', (req, res) => {
    res.render('services', { activePage: 'services' });
});

router.get('/gallery', (req, res) => {
    res.render('gallery', { activePage: 'gallery' });
});

router.get('/about', (req, res) => {
    res.render('about', { activePage: 'about' });
});

router.get('/contact', (req, res) => {
    res.render('contact', { activePage: 'contact', successMessage: null, errorMessage: null });
});

// POST route for handling contact form submission
router.post('/contact', async (req, res) => {
    try {
        const { name, email, phone, message, serviceType } = req.body;
        
        const newContact = new Contact({
            name,
            email,
            phone,
            message,
            serviceType
        });

        await newContact.save();

        res.render('contact', { 
            activePage: 'contact', 
            successMessage: 'Contact saved successfully. We will get in touch with you soon!',
            errorMessage: null
        });
    } catch (error) {
        console.error('Error saving contact:', error);
        res.render('contact', { 
            activePage: 'contact', 
            successMessage: null,
            errorMessage: 'Failed to submit your request. Please ensure all fields are valid and try again.'
        });
    }
});

module.exports = router;
