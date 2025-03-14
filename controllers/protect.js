const jwt = require("jsonwebtoken");
require("dotenv").config();
const { JWT_SECRET } = process.env;
module.exports.protect = (req, res, next) => {
  try {
    const token = req.cookies.jwt;

    if (!token) {
      console.log("No token found");
      return res.status(401).json({ message: "VOUS DEVEZ VOUS CONNECTER" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    //console.log("Token decoded:", decoded);
    req.user = {
      userId: decoded.userId, // ID de l'utilisateur
      role: decoded.userType ,     // Rôle de l'utilisateur (admin, entreprise, enseignant, étudiant)
      email: decoded.email    // Email de l'utilisateur
    };
    next(); // Autorise l'accès
  } catch (err) {
    console.log("Token verification failed:", err.message);
    res.status(401).json({ message: "TOKEN INVALIDE" });
  }
};
