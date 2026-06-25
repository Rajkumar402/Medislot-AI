import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'medislot-dev-secret-change-in-production';

/**
 * Sign a JWT for authenticated user sessions (7-day expiry).
 */
export function signToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email, fullName: user.full_name },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
}

/**
 * Middleware — require valid Bearer token.
 */
export function requireAuth(req, res, next) {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Authentication required. Please log in.' });
  }

  try {
    const token = header.slice(7);
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ error: 'Session expired. Please log in again.' });
  }
}

export { JWT_SECRET };
