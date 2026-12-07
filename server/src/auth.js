import jwt from 'jsonwebtoken';

export function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      message: 'Authentication required. Please log in.'
    });
  }

  const token = authHeader.slice(7);

  if (!process.env.JWT_SECRET) {
    console.error('JWT_SECRET is not configured.');
    return res.status(500).json({
      message: 'Server authentication configuration error.'
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (!decoded || !decoded.email) {
      return res.status(401).json({
        message: 'Invalid authentication token.'
      });
    }

    req.admin = decoded;
    next();

  } catch (error) {
    return res.status(401).json({
      message: 'Session expired or invalid. Please log in again.'
    });
  }
}