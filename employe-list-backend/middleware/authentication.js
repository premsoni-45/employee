import User from "../model/user.js";

export const authMiddleware = async (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1]; // Assuming the token is sent in the Authorization header as "Bearer <token>"
    if (!token) {
        return res.status(401).json({ message: 'No token provided' });
    }

    const secretKey = process.env.JWT_SECRET; // Use the same secret key used for signing the token
    try {
        const decoded = jwt.verify(token, secretKey);

        if (!decoded) {
            return res.status(401).json({ message: 'Invalid token' });
        }

        const userId = decoded.id; // Assuming the payload contains the user ID
        const user = await User.findById(userId);
        if (!user) {
            return res.status(401).json({ message: 'User not found' });
        }
        // Authentication logic here
        next();
    } catch (error) {
        return res.status(401).json({ message: 'Invalid token' });
    }
};