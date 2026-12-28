// Purpose: Express middleware for JWT authentication (`auth`) and admin role authorization (`admin`).
// Key dependencies: jsonwebtoken, models.js (Admin and User models).
// Affects: Protects private routes in backend/src/index.js such as /api/auth/me, /api/dashboard/me, and all /api/admin/* endpoints.

import jwt from 'jsonwebtoken';
import { Admin, User } from './models.js';

export async function auth(req, res, next) {
  try {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : null;
    if (!token) return res.status(401).json({ message: 'Authentication required' });
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const account =
      (payload.role === 'admin' ? await Admin.findById(payload.id) : null) ||
      (await User.findById(payload.id)) ||
      (await Admin.findById(payload.id));
    if (!account) return res.status(401).json({ message: 'Invalid session' });
    req.user = account;
    next();
  } catch {
    res.status(401).json({ message: 'Invalid or expired token' });
  }
}

export function admin(req, res, next) {
  if (req.user?.role !== 'admin') return res.status(403).json({ message: 'Administrator access required' });
  next();
}
