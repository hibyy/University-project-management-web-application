const jwt = require("jsonwebtoken");
require("dotenv").config();
const { JWT_SECRET } = process.env;
const cookieParser = require("cookie-parser");

const parseCookies = cookieParser();

module.exports = (req, res, next) => {
  parseCookies(req, res, () => {
    try {
      const token = req.cookies.jwt;

      if (!token) {
        return res.status(401).json({ message: "VOUS DEVEZ VOUS CONNECTER" });
      }

      const decoded = jwt.verify(token, JWT_SECRET);
      req.user = {
        id: decoded.userId,  // Changed from userId to id for consistency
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