// ==============================
// SECTION: IMPORTS
// PURPOSE: Load dependencies
// ==============================

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();


// ==============================
// SECTION: APP INIT
// ==============================

const app = express();


// ==============================
// SECTION: MIDDLEWARE
// ==============================

app.use(cors());
app.use(express.json());


// ==============================
// SECTION: DATABASE CONNECTION
// PURPOSE: Connect to MongoDB
// ==============================

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected ✅");
    })
    .catch((err) => {
        console.error("MongoDB Error:", err);
    });


// ==============================
// SECTION: TEST ROUTE
// ==============================

app.get('/', (req, res) => {
    res.send('Backend + DB running 🚀');
});


// ==============================
// SECTION: SERVER START
// ==============================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

// ==============================
// SECTION: ROUTES IMPORT
// ==============================

const contactRoutes = require('./routes/contactRoutes');


// ==============================
// SECTION: ROUTES USE
// ==============================

app.use('/api', contactRoutes);