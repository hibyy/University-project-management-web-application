const jwt = require("jsonwebtoken");
require("dotenv").config();
const { JWT_SECRET } = process.env;
const cookieParser = require("cookie-parser");

const parseCookies = cookieParser();

const authenticateToken = (req, res, next) => {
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
        equipeId: decoded.equipeId,
      };
      next();
    } catch (err) {
      console.error("Erreur lors de la vérification du token:", err);
      res.status(401).json({ message: "TOKEN INVALIDE" });
    }
  });
};

module.exports = authenticateToken;
