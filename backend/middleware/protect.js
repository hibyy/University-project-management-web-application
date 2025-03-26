const jwt = require("jsonwebtoken");
require("dotenv").config();
const { JWT_SECRET } = process.env;
const cookieParser = require("cookie-parser");

const parseCookies = cookieParser();

module.exports = (req, res, next) => {
  // Utilisez cookie-parser pour parser les cookies avant de les utiliser
  parseCookies(req, res, () => {
    try {
      const token = req.cookies.jwt;

      if (!token) {
        return res.status(401).json({ message: "VOUS DEVEZ VOUS CONNECTER" });
      }

      const decoded = jwt.verify(token, JWT_SECRET);
      req.user = {
        userId: decoded.userId,
        role: decoded.role,
        email: decoded.email,
      };
      next();
    } catch (err) {
      console.error("Erreur lors de la vérification du token:", err);
      res.status(401).json({ message: "TOKEN INVALIDE" });
    }
  });
};
