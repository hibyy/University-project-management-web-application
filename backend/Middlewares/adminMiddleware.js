const asyncHandler = require('express-async-handler');
const jwt = require('jsonwebtoken');

if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not defined in environment variables");
}

// Middleware: Authenticate user based on JWT token
const authenticate = asyncHandler(async (req, res, next) => {
    try {
        const authHeader = req.header('Authorization');
        const token = authHeader?.split(' ')[1]; // Ensure safe extraction

        if (!token) {
            return res.status(401).json({ error: 'Unauthorized: Token required' });
        }

        req.user = jwt.verify(token, process.env.JWT_SECRET);
        next();
    } catch (error) {
        return res.status(401).json({ error: 'Unauthorized: Invalid or expired token' });
    }
});

// Middleware: Ensure the user is an admin
const isAdmin = (req, res, next) => {
    if (!req.user?.role || req.user.role !== 'admin') {
        return res.status(403).json({ error: 'Forbidden: Admin privileges required' });
    }
    next();
};

module.exports = { authenticate, isAdmin };
