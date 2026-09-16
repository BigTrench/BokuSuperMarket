 const jwt = require('jsonwebtoken');


 //middleware to verify the token

    exports.verifyToken = (req, res, next) => {
        const token = req.headers.authorization && req.headers.authorization.split(' ')[1]; // Get the token from the Authorization header
        if (!token) {
            return res.status(401).json({ message: 'Access denied. No token provided.' });
        }
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = decoded;
            next();
        } catch (error) {
            res.status(400).json({ message: 'Invalid token.' });
        }
    };