const jwt = require("jsonwebtoken");
require("dotenv").config();
const { JWT_SECRET } = process.env;
const cookieParser = require('cookie-parser');

// Middleware pour parser les cookies
const parseCookies = cookieParser();

// Middleware de vérification du token
module.exports = (req, res, next) => {
  // Utilisez cookie-parser pour parser les cookies avant de les utiliser
  parseCookies(req, res, () => {
    console.log("Cookies reçus:", req.cookies); // Ajoutez ce log pour déboguer
    try {
      const token = req.cookies.jwt;

      if (!token) {
        return res.status(401).json({ message: "VOUS DEVEZ VOUS CONNECTER" });
      }

      console.log("Token reçu:", token);
      console.log("Clé secrète utilisée:", JWT_SECRET);

      const decoded = jwt.verify(token, JWT_SECRET);
      req.user = {
        userId: decoded.userId,
        role: decoded.role,
        email: decoded.email
      };
      next();
    } catch (err) {
      console.error("Erreur lors de la vérification du token:", err);
      res.status(401).json({ message: "TOKEN INVALIDE" });
    }
  });
};