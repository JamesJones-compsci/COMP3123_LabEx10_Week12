const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = 5000;

// In real apps use process.env.JWT_SECRET
const JWT_SECRET = 'my_super_secret_key';

app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());

// Hardcoded demo user
const DEMO_USER = {
  username: 'testuser',
  password: 'password123'
};

// 1) LOGIN ROUTE: POST /api/login
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;

  if (username === DEMO_USER.username && password === DEMO_USER.password) {
    const payload = { username };
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '1h' });

    return res.json({
      success: true,
      token
    });
  }

  return res.status(401).json({
    success: false,
    message: 'Invalid username or password'
  });
});

// 2) AUTH MIDDLEWARE: verify JWT
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization']; // "Bearer token"
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Token missing' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      console.error(err);
      return res.status(403).json({ message: 'Invalid or expired token' });
    }
    req.user = user; // e.g. { username: 'testuser', iat:..., exp:... }
    next();
  });
}

// 3) PROTECTED ROUTE: GET /api/protected
app.get('/api/protected', authenticateToken, (req, res) => {
  res.json({
    message: 'You accessed a protected route!',
    user: req.user
  });
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
