// ==============================
// SECTION: IMPORTS
// ==============================

const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');


// ==============================
// SECTION: CREATE CONTACT
// PURPOSE: Save user message
// ==============================

router.post('/contact', async (req, res) => {
    try {
        const { name, email, message } = req.body;

        // basic validation
        if (!name || !email || !message) {
            return res.status(400).json({ error: "All fields required" });
        }

        const newContact = new Contact({
            name,
            email,
            message
        });

        await newContact.save();

        res.status(201).json({ message: "Message saved successfully" });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Server error" });
    }
});

module.exports = router;