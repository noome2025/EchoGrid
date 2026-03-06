import authRoutes from '../server/routes/auth.js';

export default function handler(req, res) {
  return authRoutes(req, res);
}
