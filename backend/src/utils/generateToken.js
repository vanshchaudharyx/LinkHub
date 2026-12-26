const jwt = require('jsonwebtoken');

const COOKIE_NAME = 'token';
const DEFAULT_EXPIRES_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

const getCookieOptions = () => {
  const isProd = process.env.NODE_ENV === 'production';
  const sameSite = process.env.COOKIE_SAME_SITE || (isProd ? 'none' : 'lax');

  return {
    httpOnly: true,
    secure: isProd || sameSite === 'none',
    sameSite,
    path: '/',
    maxAge: DEFAULT_EXPIRES_MS,
  };
};

const generateToken = (userId) => {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error('JWT_SECRET is not defined in environment variables');
  }

  return jwt.sign({ id: userId.toString() }, secret, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
};

const setAuthCookie = (res, userId) => {
  const token = generateToken(userId);
  res.cookie(COOKIE_NAME, token, getCookieOptions());
  return token;
};

const clearAuthCookie = (res) => {
  res.clearCookie(COOKIE_NAME, {
    ...getCookieOptions(),
    maxAge: undefined,
  });
};

module.exports = {
  COOKIE_NAME,
  generateToken,
  setAuthCookie,
  clearAuthCookie,
};
