const express = require('express');
const app = express();
require('dotenv').config();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const cookieParser = require('cookie-parser');
const cors = require('cors');
app.use('/uploads', express.static('uploads'));

// Enable CORS for frontend 
app.use(cors({
    origin: ["http://localhost:3000", "http://localhost:3001"], 
    credentials: true
  }));
  
  

app.use(express.json());
app.use(cookieParser()); // Add cookie parser if you're using authentication

const authRoutes = require('./routes/authRoute');
const sujetRoutes = require('./routes/sujetRoutes');
const adminRoutes = require('./routes/AdminRoute');

app.use('/', adminRoutes);
app.use('/', authRoutes);
app.use('/', sujetRoutes);

// Test Database Connection
async function testConnection() {
    try {
        await prisma.$connect();
        console.log('Successfully connected to the database');
    } catch (error) {
        console.error('Failed to connect to the database:', error);
    } finally {
        await prisma.$disconnect();
    }
}

testConnection();

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Serveur en écoute sur http://localhost:${PORT}`);
});


