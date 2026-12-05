import jwt from 'jsonwebtoken';
import { users } from '../data/store.js';

export function auth(req, res, next) {
  const token = (req.headers.authorization || '')
    .replace(/^Bearer\s+/i, '');

  if (!token) {
    return res.status(401).json({
      error: 'Authentication required'
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = users.find(
      u => String(u.id) === String(decoded.id)
    );

    if (!user) {
      return res.status(401).json({
        error: 'User not found'
      });
    }

    if (!user.active) {
      return res.status(403).json({
        error: 'Account deactivated'
      });
    }

    req.user = {
      id: user.id,
      role: user.role
    };

    next();

  } catch (error) {
    return res.status(401).json({
      error: 'Invalid or expired token'
    });
  }
}

export function adminOnly(req, res, next) {
  if (req.user?.role !== 'admin') {
    return res.status(403).json({
      error: 'Admin access required'
    });
  }

  next();
}