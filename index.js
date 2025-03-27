const express = require("express");
const app = express();
require("dotenv").config();
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
const cookieParser = require("cookie-parser");

const authRoutes = require("./backend/routes/authRoute");
const sujetRoutes = require("./backend/routes/sujetRoutes");
const adminRoutes = require("./backend/routes/AdminRoute");
const dataRoutes = require("./backend/routes/dataRoute");
app.use(express.json());
app.use("/", adminRoutes);
app.use("/", authRoutes);
app.use("/", sujetRoutes);
app.use("/", dataRoutes);

async function testConnection() {
  try {
    await prisma.$connect();
    console.log("Successfully connected to the database");
  } catch (error) {
    console.error("Failed to connect to the database:", error);
  } finally {
    await prisma.$disconnect();
  }
}

testConnection();
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Serveur en écoute sur http://localhost:${PORT}`);
});
