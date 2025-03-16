const express = require('express');
const dotenv = require('dotenv');
const sujetRoutes = require('./routes/AdminRoute');

dotenv.config();
const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

// Mount the sujet routes
app.use('/sujets', sujetRoutes);

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
