const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const { doubleCsrf } = require('csrf-csrf');
const authRoutes = require('./routes/authRoutes');
const habitRoutes = require('./routes/habitRoutes');

const app = express();
const port = 5000;

// Restrict CORS to trusted frontend origin only
const ALLOWED_ORIGIN = process.env.FRONTEND_ORIGIN || 'http://localhost:5173';
app.use(cors({
  origin: ALLOWED_ORIGIN,
  credentials: true
}));
app.use(express.json());
app.use(cookieParser());

// CSRF protection
const { generateToken, doubleCsrfProtection } = doubleCsrf({
  getSecret: () => process.env.CSRF_SECRET || 'csrf-secret-change-in-production',
  cookieName: 'x-csrf-token',
  cookieOptions: { sameSite: 'lax', secure: process.env.NODE_ENV === 'production', httpOnly: true, path: '/' },
  ignoredMethods: ['GET', 'HEAD', 'OPTIONS'],
  size: 64,
  getTokenFromRequest: (req) => req.headers['x-csrf-token']
});

// Expose CSRF token endpoint (GET is safe, no protection needed)
app.get('/csrf-token', (req, res) => {
  res.json({ csrfToken: generateToken(req, res) });
});

// API Routes
app.use('/auth', authRoutes); // Auth routes don't need CSRF as they establish the session
app.use('/habits', doubleCsrfProtection, habitRoutes); // Protect habit routes with CSRF

// Global Error Handler
app.use((err, req, res, next) => {
  if (err.code === 'EBADCSRFTOKEN') {
    console.error('CSRF validation failed');
    return res.status(403).json({ error: 'Invalid CSRF token' });
  }
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// Start server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});